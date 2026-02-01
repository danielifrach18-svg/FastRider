export type VenueType = "attraction" | "food_stand" | "restaurant";
export type Order = "ASC" | "DESC";
export type SortBy = "name" | "waitTime" | "rating";

export interface VenueQuery {
  areaId?: string;
  type?: VenueType;
  search?: string;
  sortBy?: SortBy;
  order?: Order;
}
