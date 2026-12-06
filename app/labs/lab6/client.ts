import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const fetchLab6Status = async () => {
  const { data } = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return data;
};
