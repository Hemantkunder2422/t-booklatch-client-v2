export type ApiError = {
  status: number | null;
  message: string; // first message for toast
  messages: string[]; // all messages , e.g validation errors
};
