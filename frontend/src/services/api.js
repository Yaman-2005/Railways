import axios from 'axios';

const API_BASE_URL = '/api';

let currentSessionId = localStorage.getItem('sessionId');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add session ID to requests
apiClient.interceptors.request.use((config) => {
  if (currentSessionId) {
    config.headers['X-Session-Id'] = currentSessionId;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (username, password, email, role) =>
    apiClient.post('/auth/register', { username, password, email, role }),
  
  login: (username, password) =>
    apiClient.post('/auth/login', { username, password }),
  
  logout: () =>
    apiClient.post('/auth/logout'),
  
  getCurrentUser: () =>
    apiClient.get('/auth/me'),
  
  setSessionId: (sessionId) => {
    currentSessionId = sessionId;
    localStorage.setItem('sessionId', sessionId);
  },
  
  clearSessionId: () => {
    currentSessionId = null;
    localStorage.removeItem('sessionId');
  }
};

// Train APIs
export const trainAPI = {
  getSchedule: (fromCity, toCity, date) =>
    apiClient.get('/trains/schedule', {
      params: { fromCity, toCity, date }
    }),
  
  addTrain: (trainData) =>
    apiClient.post('/trains/add', trainData),
  
  dropTrain: (trainId) =>
    apiClient.delete(`/trains/drop/${trainId}`)
};

// Reservation APIs
export const reservationAPI = {
  makeReservation: (trainId, numTickets) =>
    apiClient.post('/reservations/make', { trainId, numTickets }),
  
  dropReservation: (reservationId) =>
    apiClient.post('/reservations/drop', { reservationId }),
  
  getUserReservations: () =>
    apiClient.get('/reservations')
};

// Billing APIs
export const billingAPI = {
  makePayment: (reservationId, amount, paymentType, cardLastFour) =>
    apiClient.post('/billing/pay', {
      reservationId,
      amount,
      paymentType,
      cardLastFour
    }),
  
  getBalance: () =>
    apiClient.get('/billing/balance'),
  
  getReservationBalance: (reservationId) =>
    apiClient.get(`/billing/reservation/${reservationId}`)
};

// Report APIs
export const reportAPI = {
  getReservationsByTrain: () =>
    apiClient.get('/reports/reservations-by-train'),
  
  getTrainDetail: (trainId) =>
    apiClient.get(`/reports/train/${trainId}`),
  
  getRevenue: () =>
    apiClient.get('/reports/revenue')
};

export default apiClient;
