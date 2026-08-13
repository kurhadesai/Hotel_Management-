import api from "./api";

export const publicService = {
  getHomeSummary: () => api.get("/content/home-summary").then((res) => res.data.data),
  getAboutSummary: () => api.get("/content/about-summary").then((res) => res.data.data),
  getContactSummary: () => api.get("/content/contact-summary").then((res) => res.data.data),
  getRooms: () => api.get("/content/rooms").then((res) => res.data.data),
  getRoom: (id) => api.get(`/content/rooms/${id}`).then((res) => res.data.data),
  getBlogEvents: () => api.get("/content/blog-events").then((res) => res.data.data),
  sendContactMessage: (payload) => api.post("/contact", payload).then((res) => res.data),
  createBooking: (payload) => api.post("/bookings", payload).then((res) => res.data),
};

export const authService = {
  login: (username, password) => api.post("/auth/login", { username, password }).then((res) => res.data),
  getMe: () => api.get("/auth/me").then((res) => res.data.data),
};

export const messagesService = {
  getAll: () => api.get("/contact").then((res) => res.data.data),
  remove: (id) => api.delete(`/contact/${id}`).then((res) => res.data),
};

export const bookingsService = {
  getAll: () => api.get("/bookings").then((res) => res.data.data),
  updateStatus: (id, status) => api.put(`/bookings/${id}`, { status }).then((res) => res.data),
  remove: (id) => api.delete(`/bookings/${id}`).then((res) => res.data),
};
