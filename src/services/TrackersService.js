import api from "./api";

const TrackersService = {
  getAll() {
    return api.get("/trackers");
  },

  getById(id) {
    return api.get(`/trackers/${id}`);
  },

  create(data) {
    return api.post("/trackers", data);
  },

  delete(id) {
    return api.delete(`/trackers/${id}`);
  },
};

export default TrackersService;
