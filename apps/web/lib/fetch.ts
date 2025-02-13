import { createFetch } from "@better-fetch/fetch";

export const $fetch = createFetch({
  baseURL: `${process.env.API_URL}/v1`,
});
