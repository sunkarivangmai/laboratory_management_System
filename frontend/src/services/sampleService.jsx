import api from "../api/axios";

export const getSamples = async () => {

  const response = await api.get(
    "/samples/"
  );

  return response.data;
};

export const updateSample = async (
  id,
  data
) => {

  const response = await api.patch(
    `/samples/${id}/`,
    data
  );

  return response.data;
};