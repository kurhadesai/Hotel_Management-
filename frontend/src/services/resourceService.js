import api from "./api";

/**
 * Builds a small set of helper functions for a REST resource exposed by the
 * generic backend CRUD routes (e.g. /api/content/rooms).
 */
export function createResourceService(endpoint) {
  return {
    getAll: () => api.get(endpoint).then((res) => res.data.data),
    getOne: (id) => api.get(`${endpoint}/${id}`).then((res) => res.data.data),
    create: (formData) =>
      api
        .post(endpoint, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => res.data),
    update: (id, formData) =>
      api
        .put(`${endpoint}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => res.data),
    remove: (id) => api.delete(`${endpoint}/${id}`).then((res) => res.data),
  };
}

export const resources = {
  sliders: createResourceService("/content/sliders"),
  homeAbout: createResourceService("/content/home-about"),
  services: createResourceService("/content/services"),
  rooms: createResourceService("/content/rooms"),
  testimonials: createResourceService("/content/testimonials"),
  blogEvents: createResourceService("/content/blog-events"),
  aboutUs: createResourceService("/content/about-us"),
  aboutServices: createResourceService("/content/about-services"),
  restaurants: createResourceService("/content/restaurants"),
  videos: createResourceService("/content/videos"),
  gallery: createResourceService("/content/gallery"),
  info: createResourceService("/content/info"),
  map: createResourceService("/content/map"),
};
