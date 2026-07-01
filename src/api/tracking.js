// Mock API service for handling Tokens, Window Scheduling, and Drone Tracking

export const generateCollectionToken = async (orderId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'TKN-' + Math.floor(Math.random() * 10000),
        windowNumber: 'W-0' + Math.floor(Math.random() * 9 + 1),
        timeSlot: '14:30 - 15:00',
        location: 'Central Hub, New Delhi'
      });
    }, 600);
  });
};

export const requestDroneAirlift = async (gpsCoordinates) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        trackingId: 'DRN-TRK-' + Math.floor(Math.random() * 99999),
        etaMinutes: 18,
        payload: '75kg Split Module (25% Capacity)'
      });
    }, 1500);
  });
};
