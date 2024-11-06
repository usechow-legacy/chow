export type MutationResponse<K, T = void> = {
  success: boolean;
  errors?: Array<{ field: K; message: string }>;
  data?: T;
};
