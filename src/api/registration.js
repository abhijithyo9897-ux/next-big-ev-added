// Mock API service for handling User, Client, and Attendee Registrations

export const registerUser = async (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'User registered successfully for Next Big EV ecosystem',
        userId: 'EV-USR-' + Math.floor(Math.random() * 10000)
      });
    }, 800);
  });
};

export const registerClientFleet = async (clientData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Fleet client and attendee mechanic profiles registered',
        fleetId: 'EV-FLT-' + Math.floor(Math.random() * 10000)
      });
    }, 1200);
  });
};
