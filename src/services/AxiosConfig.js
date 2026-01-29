import axios from "axios";

const axiosConfig = async (method, url, reqBody) => {
  let configObj = {
    method: method,
    url: url,
    data: reqBody,
  };

  return await axios(configObj)
    .then((res) => {
      return res;
    })
    .catch((error) => {
      return error;
    });
};

export default axiosConfig;
