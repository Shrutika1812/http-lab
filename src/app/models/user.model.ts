export interface User {
  id:       number;
  name:     string;
  username: string;
  email:    string;
  phone?:   string;   // ? means optional — may or may not be in the response
  website?: string;
  address?: {
    street: string;
    suite:  string;
    city:   string;
    zipcode: string;
  };
  company?: {
    name: string;
  };
}

export interface Post {
  id:     number;
  userId: number;
  title:  string;
  body:   string;
}

export interface PaginatedResponse<T> {
  data:    T;
  total:   number;
  page:    number;
  limit:   number;
}
