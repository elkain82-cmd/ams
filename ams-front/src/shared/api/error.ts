export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export const handleApiError = (error: any): ApiError => {
  if (error.response) {
    return {
      message: error.response.data?.message || 'An error occurred',
      code: error.response.data?.code,
      status: error.response.status,
    };
  } else if (error.request) {
    return {
      message: 'No response from server',
      status: 0,
    };
  } else {
    return {
      message: error.message || 'An unexpected error occurred',
    };
  }
};
