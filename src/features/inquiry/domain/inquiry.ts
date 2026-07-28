export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface InquiryInput {
  name: string;
  email: string;
  message: string;
}
