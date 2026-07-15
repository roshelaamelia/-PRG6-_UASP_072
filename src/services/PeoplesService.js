import api from "./api";

const tryRequest = async (requests) => {
  let lastError;

  for (const request of requests) {
    try {
      return await request();
    } catch (error) {
      lastError = error;
      const status = error?.response?.status;
      if (status !== 404 && status !== 405 && status !== 400) {
        throw error;
      }
    }
  }

  throw lastError;
};

const buildPayload = (data, id) => {
  const payload = { ...(data || {}) };
  if (id !== undefined && id !== null && id !== "") {
    payload.id = id;
  }
  return payload;
};

const PeoplesService = {
  getAll() {
    return api.get("/people");
  },

  getById(id) {
    return api.get(`/people/${id}`);
  },

  create(data) {
    return api.post("/people", data);
  },

  update(id, data) {
    const payload = buildPayload(data, id);

    return tryRequest([
      () => api.put(`/people/${id}`, payload),
      () => api.put(`/people/update/${id}`, payload),
      () => api.post(`/people/update/${id}`, payload),
    ]);
  },

  delete(id, data) {
    const payload = buildPayload(data, id);

    return tryRequest([
      () => api.delete(`/people/${id}`, { data: payload }),
      () => api.delete(`/people/delete/${id}`, { data: payload }),
      () => api.post(`/people/delete/${id}`, payload),
    ]);
  },
};

export default PeoplesService;