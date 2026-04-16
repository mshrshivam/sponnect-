export type User = {
  _id?: string;
  name?: string;
  phone?: string;
  email?: string;
  createdAt?: Date;
};

export type Inquiry = {
  _id?: string;
  name?: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: Date;
};


