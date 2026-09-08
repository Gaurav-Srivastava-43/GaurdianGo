/*
 * GuardianGo frontend data contract
 *
 * IMPORTANT:
 * This file is intentionally small, providing static dummy frontend data.
 *
 * For now it provides development data so the frontend can be
 * developed before the backend/Blynk integration is ready.
 *
 * Later, the backend/API layer can provide the same structure
 * without requiring major changes to the UI components.
*/

export const guardianGoData = {
  device: {
    id: "GuardianGo",
    connected: true,
    status: "Online",
    wristWorn: true,
    battery: 88,
  },

  vitals: {
    heartRate: {
      value: 78,
      unit: "BPM",
    },

    spo2: {
      value: 98,
      unit: "%",
    },
  },

  safety: {
    sosActive: false,
    triggerSource: null,
    disarmAction: null,
    countdown: 30,
  },

  location: {
    latitude: 26.8467,
    longitude: 80.9462,
    source: "Smartphone GPS",
  },
};