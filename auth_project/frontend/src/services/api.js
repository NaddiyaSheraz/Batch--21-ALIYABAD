// import axios from "axios";

// const api = axios.create({
//   baseURL: "/api", 
//   withCredentials: true,
//   body: formData
// });

// export default api;


import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true
});

export default api;
