/**
 * RailPulse AI — Section Topology, Physics Constants & Configuration
 */

const CONFIG = {
  section: {
    name: "Golden Quad Corridor (Grand Junction — Apex Metro)",
    totalLengthKm: 24.0, // 24 km section
    stations: [
      { id: "STN_A", name: "Central Terminal", kmStart: 0.0, kmEnd: 1.5, platforms: 3, major: true },
      { id: "STN_B", name: "Silver Oak Junction", kmStart: 8.0, kmEnd: 9.5, platforms: 2, hasLoop: true },
      { id: "STN_C", name: "Riverbed Canyon", kmStart: 15.2, kmEnd: 16.8, platforms: 2, hasLoop: true },
      { id: "STN_D", name: "Apex Metro Gateway", kmStart: 22.5, kmEnd: 24.0, platforms: 3, major: true }
    ],
    // Fixed block signal positions (every 1.5 km)
    fixedBlockSignals: [
      0.0, 1.5, 3.0, 4.5, 6.0, 7.5, 9.0, 10.5, 12.0, 13.5, 15.0, 16.5, 18.0, 19.5, 21.0, 22.5, 24.0
    ],
    // Passing Loops & Interlockings
    loops: [
      { id: "LOOP_1", name: "Silver Oak Siding", kmStart: 7.5, kmEnd: 10.0, maxSpeedKmH: 50 },
      { id: "LOOP_2", name: "Riverbed Siding", kmStart: 14.8, kmEnd: 17.2, maxSpeedKmH: 50 }
    ],
    // Elevation gradient profiles (affect train traction and braking distance)
    gradients: [
      { kmStart: 0.0, kmEnd: 4.0, gradientPercent: 0.0 },
      { kmStart: 4.0, kmEnd: 7.5, gradientPercent: 0.85 }, // Incline
      { kmStart: 7.5, kmEnd: 12.0, gradientPercent: 0.0 },
      { kmStart: 12.0, kmEnd: 15.0, gradientPercent: -0.75 }, // Decline
      { kmStart: 15.0, kmEnd: 24.0, gradientPercent: 0.1 }
    ]
  },

  // Train Archetypes Specs
  trainTypes: {
    VANDE_BHARAT: {
      type: "High-Speed Express",
      code: "VB",
      color: "#00e5ff",
      maxSpeedKmH: 160,
      accelRate: 0.75, // m/s^2
      brakeRate: 1.0,  // m/s^2
      lengthMeters: 320,
      weightTonnes: 450,
      priority: 10,
      energyKwhPerKm: 18.5,
      passengers: 1128
    },
    EXPRESS_INTERCITY: {
      type: "Superfast Express",
      code: "EXP",
      color: "#9d4edd",
      maxSpeedKmH: 130,
      accelRate: 0.48,
      brakeRate: 0.82,
      lengthMeters: 480,
      weightTonnes: 680,
      priority: 8,
      energyKwhPerKm: 22.0,
      passengers: 1450
    },
    SUBURBAN_LOCAL: {
      type: "Suburban Rapid Transit",
      code: "SUB",
      color: "#10b981",
      maxSpeedKmH: 100,
      accelRate: 0.85,
      brakeRate: 0.95,
      lengthMeters: 280,
      weightTonnes: 380,
      priority: 6,
      energyKwhPerKm: 14.0,
      passengers: 2200
    },
    HEAVY_FREIGHT: {
      type: "Heavy-Haul Freight",
      code: "FRT",
      color: "#f59e0b",
      maxSpeedKmH: 75,
      accelRate: 0.20,
      brakeRate: 0.45,
      lengthMeters: 750,
      weightTonnes: 4200,
      priority: 3,
      energyKwhPerKm: 48.0,
      grossTonnes: 4200
    }
  },

  // Default Signalling Parameters
  signalling: {
    fixedBlockSafetyMarginM: 400, // Safety overlap buffer
    movingBlockReactionTimeSec: 2.5, // ETCS-inspired virtual moving block driver/system reaction time
    movingBlockSafetyMarginM: 120, // Dynamic virtual safety buffer
    fixedBlockMinHeadwayMin: 10.5, // Average fixed block headway
    movingBlockMinHeadwayMin: 3.2   // AI moving block compressed headway
  }
};

window.CONFIG = CONFIG;
