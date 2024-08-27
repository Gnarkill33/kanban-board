import axios from 'axios'

export const axiosBaseQuery = ({ baseURL } = { baseURL: "" }) =>
  async (args: any, api: any) => {
    // const { getState } = api;
    // const { token } = getState().authentication;

    try {
      const result = await axios({
        baseURL,
        headers: {
          ...args.headers,
          authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6IktyaXN0aW5hIiwiZW1haWwiOiJrcmlzYmxrdkBnbWFpbC5jb20iLCJzdWIiOiI2NmNkZmFjZjc1YjI4MTNjM2ZjZDBmMzIiLCJpYXQiOjE3MjQ3NzUxNTYsImV4cCI6MTcyNTk4NDc1Nn0.dWWcBnO2rWGWVKijXaCndH4vNxd18AEW6QF_SxYDO5M
`
        },
        ...args, // url, method, params, etc...
      });
      return result;
    } catch (err) {
      return {
        error: {
          // @ts-ignore
          status: err.response?.status,
          // @ts-ignore
          data: err.response?.data || err.message,
        },
      };
    }
  };