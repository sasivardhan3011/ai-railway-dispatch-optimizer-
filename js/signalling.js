/**
 * RailPulse AI — Signalling & Interlocking Engine
 * Supports Conventional 4-Aspect Fixed Block Signalling & ETCS-Inspired Virtual Moving Block
 */

class SignallingEngine {
  constructor(config) {
    this.config = config;
    this.mode = "MOVING_BLOCK"; // "FIXED_BLOCK" or "MOVING_BLOCK"
  }

  setMode(newMode) {
    this.mode = newMode;
  }

  /**
   * Updates signal aspects for Fixed Block 4-Aspect automatic block signalling
   * @param {Array} trains - All active trains on the section
   * @param {Array} fixedSignals - List of fixed signal km positions
   */
  evaluateFixedBlockSignals(trains, fixedSignals) {
    const signalStates = [];
    
    // Evaluate for both UP (direction: 1) and DOWN (direction: -1) lines
    ['UP', 'DOWN'].forEach(trackLine => {
      for (let i = 0; i < fixedSignals.length - 1; i++) {
        const sigKm = fixedSignals[i];
        const nextSigKm = fixedSignals[i + 1];
        const direction = trackLine === 'UP' ? 1 : -1;
        const blockId = `SIG_${trackLine}_${i}`;

        // Find trains in this block or upcoming blocks
        let aspect = "GREEN"; // Default Clear
        let speedLimit = 160;

        // Check occupancy of current block [i, i+1]
        const trainsInBlock0 = trains.filter(t => 
          t.trackLine === trackLine && 
          t.kmPosition >= Math.min(sigKm, nextSigKm) && 
          t.kmPosition <= Math.max(sigKm, nextSigKm)
        );

        if (trainsInBlock0.length > 0) {
          aspect = "RED"; // Danger
          speedLimit = 0;
        } else if (i + 1 < fixedSignals.length - 1) {
          // Check block 1 ahead
          const sig1 = fixedSignals[i + 1];
          const sig2 = fixedSignals[i + 2];
          const trainsInBlock1 = trains.filter(t => 
            t.trackLine === trackLine && 
            t.kmPosition >= Math.min(sig1, sig2) && 
            t.kmPosition <= Math.max(sig1, sig2)
          );

          if (trainsInBlock1.length > 0) {
            aspect = "YELLOW"; // Caution
            speedLimit = 45;
          } else if (i + 2 < fixedSignals.length - 1) {
            // Check block 2 ahead
            const sig3 = fixedSignals[i + 3];
            const trainsInBlock2 = trains.filter(t => 
              t.trackLine === trackLine && 
              t.kmPosition >= Math.min(sig2, sig3) && 
              t.kmPosition <= Math.max(sig2, sig3)
            );

            if (trainsInBlock2.length > 0) {
              aspect = "DOUBLE_YELLOW"; // Attention
              speedLimit = 80;
            }
          }
        }

        signalStates.push({
          id: blockId,
          trackLine: trackLine,
          km: sigKm,
          nextKm: nextSigKm,
          aspect: aspect,
          speedLimitKmH: speedLimit
        });
      }
    });

    return signalStates;
  }

  /**
   * Evaluates AI Moving Block Safe Envelope & Target Speed for a given train
   * @param {Object} train - Current train
   * @param {Array} allTrains - All active trains
   * @returns {Object} Target advisory speed, safe following distance, and headroom
   */
  evaluateMovingBlockAuthority(train, allTrains) {
    // Find leader train on same track in same direction
    const sameTrackTrains = allTrains.filter(t => 
      t.id !== train.id && 
      t.trackLine === train.trackLine &&
      (train.direction === 1 ? t.kmPosition > train.kmPosition : t.kmPosition < train.kmPosition)
    );

    // Sort to find immediate preceding leader
    sameTrackTrains.sort((a, b) => {
      return train.direction === 1 
        ? a.kmPosition - b.kmPosition 
        : b.kmPosition - a.kmPosition;
    });

    const leader = sameTrackTrains[0];
    
    // Dynamic Braking Envelope
    const gradient = window.TrainPhysics.getGradientAtKm(train.kmPosition, this.config.section.gradients);
    const safeBrakingDistanceM = window.TrainPhysics.calculateSafeBrakingDistance(
      train.currentSpeedKmH,
      train.specs.brakeRate,
      gradient,
      this.config.signalling.movingBlockReactionTimeSec,
      this.config.signalling.movingBlockSafetyMarginM
    );

    if (!leader) {
      // Clear track authority to section boundary
      return {
        hasLeader: false,
        distanceToLeaderM: 99999,
        safeBrakingDistanceM: safeBrakingDistanceM,
        targetSpeedKmH: train.specs.maxSpeedKmH,
        status: "CLEAR_RUNNING"
      };
    }

    // Distance to leader train rear tailboard
    const distToLeaderM = Math.abs(leader.kmPosition - train.kmPosition) * 1000 - (leader.specs.lengthMeters / 2) - (train.specs.lengthMeters / 2);

    let targetSpeed = train.specs.maxSpeedKmH;
    let status = "SAFE_TRACKING";

    if (distToLeaderM < safeBrakingDistanceM * 0.9) {
      // Urgent braking required
      targetSpeed = Math.max(0, leader.currentSpeedKmH - 10);
      status = "DECELERATING";
    } else if (distToLeaderM < safeBrakingDistanceM * 1.4) {
      // Match leader speed / advisory cruise
      targetSpeed = Math.min(train.specs.maxSpeedKmH, leader.currentSpeedKmH);
      status = "SPEED_MATCHING";
    }

    return {
      hasLeader: true,
      leaderId: leader.id,
      distanceToLeaderM: Math.max(0, Math.round(distToLeaderM)),
      safeBrakingDistanceM: safeBrakingDistanceM,
      targetSpeedKmH: Math.round(targetSpeed),
      status: status
    };
  }
}

window.SignallingEngine = SignallingEngine;
