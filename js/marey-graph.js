/**
 * RailPulse AI — Interactive Marey (Stringline) Time-Distance Diagram Renderer
 * Renders high-precision space-time train trajectories and conflict collision projections
 */

class MareyGraphRenderer {
  constructor(canvasId, config) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.config = config;

    this.timeWindowMinutes = 25; // 25 min rolling window (10 min past, 15 min future)
    this.historyTrajectories = {}; // trainId -> array of { time, km, speed }
    this.simTimeSec = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    if (window.ResizeObserver && this.canvas && this.canvas.parentElement) {
      new ResizeObserver(() => this.resize()).observe(this.canvas.parentElement);
    }
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const w = rect.width > 0 ? rect.width : (parent.clientWidth || 800);
    const h = rect.height > 0 ? rect.height : (parent.clientHeight || 280);
    const dpr = window.devicePixelRatio || 1;
    this.scale = dpr;
    const targetW = Math.floor(w * dpr);
    const targetH = Math.floor(h * dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
  }

  /**
   * Records live telemetry history for every active train
   */
  recordTrainTrajectory(trains, currentSimTimeSec) {
    this.simTimeSec = currentSimTimeSec;

    trains.forEach(t => {
      if (!this.historyTrajectories[t.id]) {
        this.historyTrajectories[t.id] = [];
      }
      this.historyTrajectories[t.id].push({
        timeSec: currentSimTimeSec,
        km: t.kmPosition,
        speed: t.currentSpeedKmH,
        trackLine: t.trackLine,
        color: t.specs.color,
        name: t.name,
        type: t.specs.type
      });

      // Prune history older than 15 minutes
      if (this.historyTrajectories[t.id].length > 600) {
        this.historyTrajectories[t.id].shift();
      }
    });
  }

  /**
   * Main render loop for the Stringline Canvas
   */
  render(trains, conflicts, signallingMode) {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const width = this.canvas.width / this.scale;
    const height = this.canvas.height / this.scale;

    ctx.save();
    ctx.scale(this.scale, this.scale);

    // Clear Background
    ctx.fillStyle = "#060913";
    ctx.fillRect(0, 0, width, height);

    // Margins
    const padLeft = 45;
    const padRight = 20;
    const padTop = 25;
    const padBottom = 25;

    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;

    const totalKm = this.config.section.totalLengthKm;

    // Coordinate Mappings
    const kmToX = (km) => padLeft + (km / totalKm) * plotWidth;
    const timeToY = (tSec) => {
      // Y-axis: Time from (currentSimTime - 10 min) at bottom to (currentSimTime + 15 min) at top
      const minTime = this.simTimeSec - 600;
      const maxTime = this.simTimeSec + 900;
      const normalized = (tSec - minTime) / (maxTime - minTime);
      return (padTop + plotHeight) - (normalized * plotHeight);
    };

    // Draw Stations Vertical Guidelines
    this.config.section.stations.forEach(stn => {
      const x1 = kmToX(stn.kmStart);
      const x2 = kmToX(stn.kmEnd);

      // Station shaded column
      ctx.fillStyle = "rgba(0, 229, 255, 0.03)";
      ctx.fillRect(x1, padTop, x2 - x1, plotHeight);

      ctx.strokeStyle = "rgba(70, 100, 160, 0.25)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x1, padTop);
      ctx.lineTo(x1, padTop + plotHeight);
      ctx.stroke();
      ctx.setLineDash([]);

      // Station Label
      ctx.fillStyle = "#8b9bb4";
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(stn.name.split(' ')[0], (x1 + x2) / 2, padTop - 8);
    });

    // Draw Passing Loops intervals
    this.config.section.loops.forEach(loop => {
      const x1 = kmToX(loop.kmStart);
      const x2 = kmToX(loop.kmEnd);
      ctx.fillStyle = "rgba(157, 78, 221, 0.06)";
      ctx.fillRect(x1, padTop, x2 - x1, plotHeight);
    });

    // Draw Horizontal Time Grid Lines (every 5 mins)
    const currentMin = Math.floor(this.simTimeSec / 60);
    for (let m = currentMin - 10; m <= currentMin + 15; m += 5) {
      const y = timeToY(m * 60);
      if (y >= padTop && y <= padTop + plotHeight) {
        ctx.strokeStyle = (m === currentMin) ? "rgba(0, 229, 255, 0.6)" : "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = (m === currentMin) ? 1.5 : 1;
        if (m === currentMin) ctx.setLineDash([4, 2]);
        else ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(padLeft + plotWidth, y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Time label on Y axis
        ctx.fillStyle = (m === currentMin) ? "#00e5ff" : "#56657f";
        ctx.font = "9px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        const mm = (m % 60 + 60) % 60;
        const hh = 10 + Math.floor(m / 60);
        ctx.fillText(`${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, padLeft - 6, y + 3);

        if (m === currentMin) {
          ctx.fillStyle = "#00e5ff";
          ctx.font = "bold 8px 'JetBrains Mono', monospace";
          ctx.textAlign = "left";
          ctx.fillText("NOW (T=0)", padLeft + plotWidth - 48, y - 4);
        }
      }
    }

    // Draw Past Trajectory Curves for each train
    Object.keys(this.historyTrajectories).forEach(trainId => {
      const pts = this.historyTrajectories[trainId];
      if (pts.length < 2) return;

      const color = pts[pts.length - 1].color || "#00e5ff";
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();

      pts.forEach((pt, idx) => {
        const x = kmToX(pt.km);
        const y = timeToY(pt.timeSec);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Current train head marker
      const latest = pts[pts.length - 1];
      const headX = kmToX(latest.km);
      const headY = timeToY(latest.timeSec);

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(headX, headY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Train ID label tag
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 9px 'JetBrains Mono', monospace";
      ctx.textAlign = latest.km > 12 ? "right" : "left";
      ctx.fillText(latest.name.split(' ')[0], headX + (latest.km > 12 ? -7 : 7), headY + 3);
    });

    // Draw Future Projected Trajectory (Lookahead with AI Optimization)
    trains.forEach(t => {
      const currentX = kmToX(t.kmPosition);
      const currentY = timeToY(this.simTimeSec);
      
      // Calculate future speed (considering loop delays or clear runs)
      const speedKmH = Math.max(30, t.advisoryTargetSpeedKmH || t.currentSpeedKmH);
      const direction = t.direction;
      const futureTimeSec = 900; // 15 mins into future
      const futureKm = Math.max(0, Math.min(totalKm, t.kmPosition + direction * (speedKmH * (futureTimeSec / 3600))));
      
      const futureX = kmToX(futureKm);
      const futureY = timeToY(this.simTimeSec + futureTimeSec);

      // AI Projected Path (Dashed glowing line)
      ctx.strokeStyle = t.specs.color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(currentX, currentY);
      ctx.lineTo(futureX, futureY);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw Conflict Marker Intersections
    conflicts.forEach(conf => {
      if (conf.timeToConflictSec) {
        const conflictTimeSec = this.simTimeSec + conf.timeToConflictSec;
        const conflictKm = parseFloat(conf.predictedKm);
        const cx = kmToX(conflictKm);
        const cy = timeToY(conflictTimeSec);

        // Glowing conflict beacon
        ctx.fillStyle = "rgba(255, 51, 102, 0.3)";
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#ff3366";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#ff3366";
        ctx.font = "bold 8px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("CONFLICT RESOLVED", cx, cy - 12);
      }
    });

    // Distance Axis at Bottom
    ctx.strokeStyle = "rgba(70, 100, 160, 0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, padTop + plotHeight);
    ctx.lineTo(padLeft + plotWidth, padTop + plotHeight);
    ctx.stroke();

    for (let k = 0; k <= totalKm; k += 4) {
      const x = kmToX(k);
      ctx.fillStyle = "#56657f";
      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${k} km`, x, padTop + plotHeight + 14);
    }

    ctx.restore();
  }
}

window.MareyGraphRenderer = MareyGraphRenderer;
