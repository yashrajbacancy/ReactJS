export type User = {
  id: number;
  firstName: string;
  lastName: string;
  bloodGroup: string;
  phone: number;
  email: string;
  age: number;
  university: string;
  company: Company;
};
type Company = {
  name: string;
};

export type filterProducts = {
  company: string[];
  university: string[];
  age: number[];
  bloodGroup: string[];
};
