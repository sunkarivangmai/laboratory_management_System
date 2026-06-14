import api from "../api/axios";

export const getPatients = async () => {
  const response = await api.get("/patients/");
  return response.data;
};

export const createPatient = async (data) => {
  const response = await api.post("/patients/", data);
  return response.data;
};

export const updatePatient = async (id, data) => {
  const response = await api.put(`/patients/${id}/`, data);
  return response.data;
};

export const deletePatient = async (id) => {
  await api.delete(`/patients/${id}/`);
};

export const searchPatients = async (query) => {
  const response = await api.get(`/patients/?search=${query}`);
  return response.data;
};