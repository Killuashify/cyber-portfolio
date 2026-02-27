import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";

const config: AxiosRequestConfig = {
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    "X-Client-Version": "CYBER_V2.0",
    "X-Encryption-Mode": "ON",
  },
};

export const satellite: AxiosInstance = axios.create(config);

satellite.interceptors.request.use(
  (config) => {
    const token = "CYBER_TOKEN_XC90_ENCRYPTED";

    if (config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers["X-Timestamp"] = Date.now().toString();
    }

    console.log(
      `%c[UPLINK] >> SENDING PACKET TO: ${config.url}`,
      "color: #ccff00; background: #000; padding: 2px 4px;",
    );
    return config;
  },
  (error) => {
    console.error("%c[SYSTEM_ERROR] FAILED TO ENCODE DATA", "color: #ff003c");
    return Promise.reject(error);
  },
);

export const simulateTransmission = async (
  data: any,
): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    console.log("%c[SYSTEM] ENCRYPTING PAYLOAD...", "color: #888");

    const delay = Math.random() * 1500 + 1000;

    setTimeout(async () => {
      try {
        const response = await satellite.post("/posts", data);

        console.log(
          `%c[SYSTEM] UPLINK SUCCESSFUL. SIGNAL STRENGTH: 98%`,
          "color: #ccff00; font-weight: bold;",
        );

        resolve(response);
      } catch (error) {
        console.error(
          "%c[CRITICAL] TRANSMISSION FAILED: INTERFERENCE DETECTED",
          "color: #ff003c",
        );
        reject(error);
      }
    }, delay);
  });
};
