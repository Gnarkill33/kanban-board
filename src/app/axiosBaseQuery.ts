import axios from 'axios'

export const axiosBaseQuery =
  ({ baseURL, token } = { baseURL: '', token: '' }) =>
  async (args: any, api: any) => {
    // const { getState } = api;
    // const { token } = getState().authentication;

    try {
      const result = await axios({
        baseURL,
        headers: {
          ...args.headers,
          authorization: `Bearer ${token}`,
        },
        ...args, // url, method, params, etc...
      })
      return result
    } catch (err) {
      return {
        error: {
          // @ts-ignore
          status: err.response?.status,
          // @ts-ignore
          data: err.response?.data || err.message,
        },
      }
    }
  }
