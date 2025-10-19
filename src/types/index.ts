export type TSuccessResponse<TData> = {
  success: true;
  message: string;
  data: TData;
};

export type TErrorResponse = {
  success: false;
  message: string;
  data?: null;
  error: string;
};