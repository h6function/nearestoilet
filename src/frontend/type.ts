export type TableRow = {
  id: string;
  placeName: string;
  address: string;
  prefecture: string;
  city: string;
  location: string;
  latitude: number;
  longitude: number;
  hasAccessibleRestroom: boolean;
  hasFamilyRestroom: boolean;
};

export type Location = TableRow & {
  distance: number;
};
