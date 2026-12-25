/**
 * RailPulse AI — Physics & Train Dynamics Engine
 * Implements Davis resistance equations, gradient effects, braking curves & energy calculations
 */

class TrainPhysicsEngine {
  constructor() {
    this.gravity = 9.81; // m/s^2
  }

  /**
   * Calculates dynamic safe braking distance (Braking Safety Envelope) in meters
   * @param {number} speedKmH - Current train speed in km/h
   * @param {number} baseBrakeRate - Train deceleration capability (m/s^2)
   * @param {number} gradientPercent - Track gradient percentage (+ for uphill, - for downhill)
   * @param {number} reactionTimeSec - System latency + driver/ATO response (s)
   * @param {number} marginMeters - Safety cushion buffer (m)
   * @returns {number} Safe distance in meters required to stop safely
   */
  calculateSafeBrakingDistance(speedKmH, baseBrakeRate, gradientPercent = 0, reactionTimeSec = 2.0, marginMeters = 100) {
    if (speedKmH <= 0.5) return marginMeters;
    
    const vMps = speedKmH / 3.6; // Convert km/h to m/s
    
    // Gradient acceleration/deceleration effect: g * sin(theta) ~ g * (gradientPercent / 100)
    const gradientAcc = this.gravity * (gradientPercent / 100);
    
    // Effective deceleration rate (downhill reduces braking capability, uphill assists it)
    const effectiveDecel = Math.max(0.2, baseBrakeRate + gradientAcc);
    
    // Distance during reaction time: S_react = v * t
    const reactionDistance = vMps * reactionTimeSec;
    
    // Pure braking distance from physics: S_brake = v^2 / (2 * a)
    const brakingDistance = (vMps * vMps) / (2 * effectiveDecel);
    
    return Math.round(reactionDistance + brakingDistance + marginMeters);
  }

  /**
   * Davis Equation for Train Resistance: R = A + B*v + C*v^2
   * Returns total resistance force in kiloNewtons (kN)
   */
  calculateResistanceForce(speedKmH, weightTonnes, lengthMeters) {
    const v = speedKmH;
    // Empirical Davis coefficients for standard rolling stock
    const A = 0.0015 * weightTonnes * 9.81; // Mechanical rolling resistance (kN)
    const B = 0.00012 * weightTonnes * v;   // Flange friction and track damping (kN)
    const C = (0.00045 + 0.00008 * (lengthMeters / 100)) * (v * v); // Aerodynamic drag (kN)
    
    return A + B + C;
  }

  /**
   * Energy consumption / regeneration rate in kW
   */
  calculateInstantaneousPower(speedKmH, accelMps2, weightTonnes, gradientPercent) {
    if (speedKmH <= 0.1) return 0;
    
    const vMps = speedKmH / 3.6;
    const massKg = weightTonnes * 1000;
    const gradeForce = massKg * this.gravity * (gradientPercent / 100);
    const accelForce = massKg * accelMps2;
    const totalForceN = accelForce + gradeForce + (this.calculateResistanceForce(speedKmH, weightTonnes, 300) * 1000);
    
    const powerWatts = totalForceN * vMps;
    const powerKw = powerWatts / 1000;
    
    // Regenerative braking when decelerating
    if (accelMps2 < -0.1) {
      const regenEfficiency = 0.42; // 42% regenerative recovery back to grid
      return powerKw * regenEfficiency;
    }
    
    return Math.max(0, powerKw);
  }

  /**
   * Calculates Optimal Green-Wave Advisory Target Speed
   * Prevents full stops at upcoming red/yellow signals by calculating coasting speed
   */
  calculateGreenWaveAdvisorySpeed(train, distToNextEventM, timeToTargetSec, speedLimitKmH) {
    if (distToNextEventM <= 50) return 0;
    if (timeToTargetSec <= 0) return speedLimitKmH;
    
    const targetV_Mps = distToNextEventM / timeToTargetSec;
    const targetV_KmH = Math.min(speedLimitKmH, targetV_Mps * 3.6);
    
    // Smooth target to avoid abrupt throttle changes
    return Math.max(25, Math.round(targetV_KmH));
  }

  /**
   * Gets gradient at a specific kilometer mark in the section
   */
  getGradientAtKm(km, gradientProfile) {
    for (const seg of gradientProfile) {
      if (km >= seg.kmStart && km <= seg.kmEnd) {
        return seg.gradientPercent;
      }
    }
    return 0.0;
  }
}

window.TrainPhysics = new TrainPhysicsEngine();
