export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface SubscribeInput {
  email: string;
}
