/**
 * RailPulse AI — Hackathon Preset Operational Scenarios
 */

const SCENARIOS = {
  MIXED_TRAFFIC_RUSH: {
    id: "MIXED_TRAFFIC_RUSH",
    name: "High-Density Mixed-Traffic Rush (Default)",
    description: "Vande Bharat + Heavy Freight + Superfast Express on same corridor. Tests speed differential resolution and loop overtaking.",
    trains: [
      {
        id: "TR_VB201",
        name: "VB-201 Vande Bharat",
        typeKey: "VANDE_BHARAT",
        trackLine: "UP",
        kmPosition: 1.2,
        direction: 1, // Eastbound
        currentSpeedKmH: 145,
        targetSpeedKmH: 160,
        delaySec: 0
      },
      {
        id: "TR_FRT302",
        name: "FRT-302 Heavy Container",
        typeKey: "HEAVY_FREIGHT",
        trackLine: "UP",
        kmPosition: 6.8,
        direction: 1,
        currentSpeedKmH: 65,
        targetSpeedKmH: 75,
        delaySec: 120
      },
      {
        id: "TR_EXP108",
        name: "EXP-108 Rajdhani Express",
        typeKey: "EXPRESS_INTERCITY",
        trackLine: "DOWN",
        kmPosition: 22.8,
        direction: -1, // Westbound
        currentSpeedKmH: 125,
        targetSpeedKmH: 130,
        delaySec: 0
      },
      {
        id: "TR_SUB504",
        name: "SUB-504 Metro Commuter",
        typeKey: "SUBURBAN_LOCAL",
        trackLine: "DOWN",
        kmPosition: 14.2,
        direction: -1,
        currentSpeedKmH: 85,
        targetSpeedKmH: 95,
        delaySec: 45
      }
    ]
  },

  SINGLE_LINE_BYPASS: {
    id: "SINGLE_LINE_BYPASS",
    name: "Down-Line Blockage & Dynamic Single-Line Bypass",
    description: "Down track at km 12-16 disabled. AI coordinates bidirectional single-line working on UP track with interlocking loop crossings.",
    trains: [
      {
        id: "TR_VB201",
        name: "VB-201 Vande Bharat",
        typeKey: "VANDE_BHARAT",
        trackLine: "UP",
        kmPosition: 3.5,
        direction: 1,
        currentSpeedKmH: 135,
        targetSpeedKmH: 160,
        delaySec: 0
      },
      {
        id: "TR_EXP108",
        name: "EXP-108 Superfast",
        typeKey: "EXPRESS_INTERCITY",
        trackLine: "UP",
        kmPosition: 19.5,
        direction: -1, // Bidirectional on UP track
        currentSpeedKmH: 110,
        targetSpeedKmH: 130,
        delaySec: 180
      },
      {
        id: "TR_FRT302",
        name: "FRT-302 Bulk Rake",
        typeKey: "HEAVY_FREIGHT",
        trackLine: "UP",
        kmPosition: 8.0,
        direction: 1,
        currentSpeedKmH: 60,
        targetSpeedKmH: 70,
        delaySec: 300
      }
    ]
  },

  CAPACITY_STRESS_TEST: {
    id: "CAPACITY_STRESS_TEST",
    name: "Capacity Stress Surge (6 Trains in Corridor)",
    description: "High-frequency convoy testing minimum headway thresholds, moving block dynamic separation, and zero phantom jams.",
    trains: [
      { id: "TR_1", name: "VB-201 Express", typeKey: "VANDE_BHARAT", trackLine: "UP", kmPosition: 18.0, direction: 1, currentSpeedKmH: 150, targetSpeedKmH: 160, delaySec: 0 },
      { id: "TR_2", name: "EXP-102 Express", typeKey: "EXPRESS_INTERCITY", trackLine: "UP", kmPosition: 12.5, direction: 1, currentSpeedKmH: 120, targetSpeedKmH: 130, delaySec: 0 },
      { id: "TR_3", name: "SUB-301 Commuter", typeKey: "SUBURBAN_LOCAL", trackLine: "UP", kmPosition: 7.2, direction: 1, currentSpeedKmH: 90, targetSpeedKmH: 95, delaySec: 0 },
      { id: "TR_4", name: "VB-202 Express", typeKey: "VANDE_BHARAT", trackLine: "DOWN", kmPosition: 5.0, direction: -1, currentSpeedKmH: 155, targetSpeedKmH: 160, delaySec: 0 },
      { id: "TR_5", name: "EXP-104 Express", typeKey: "EXPRESS_INTERCITY", trackLine: "DOWN", kmPosition: 11.2, direction: -1, currentSpeedKmH: 125, targetSpeedKmH: 130, delaySec: 0 },
      { id: "TR_6", name: "FRT-304 Container", typeKey: "HEAVY_FREIGHT", trackLine: "DOWN", kmPosition: 20.5, direction: -1, currentSpeedKmH: 68, targetSpeedKmH: 75, delaySec: 60 }
    ]
  }
};

window.SCENARIOS = SCENARIOS;
