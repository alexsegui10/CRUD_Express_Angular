export interface Venue {
  name: string;
  city: string;
  address?: string;
}

export interface Concert {
  _id?: string;
  slug?: string;
  title: string;
  artist: string;
  date: string;   // YYYY-MM-DD
  time?: string;
  venue: Venue;
  price: number;
  capacity?: number;
  available?: number;
  tags?: string[];
}

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
