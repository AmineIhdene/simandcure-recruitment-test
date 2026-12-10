export interface Address {
  street: string;
  city: string;
  country: string;
}

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  gender: string;
  email: string;
  address: Address;
  phone: string;
  cell: string;
}
