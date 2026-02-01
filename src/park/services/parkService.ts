import { Op, WhereOptions, Order } from "sequelize";
import { Area, Venue } from "../../models/index";
import { VenueQuery } from "../interfaces/park.Interface";

export const getAllVenues = async (query: VenueQuery) => {
  const { areaId, type, search, sortBy = "name", order = "ASC" } = query;

  const conditions: WhereOptions[] = [];

  if (areaId) conditions.push({ areaId });
  if (type) conditions.push({ type });
  if (search) {
    conditions.push({
      [Op.or]: [{ name: { [Op.iLike]: `%${search}%` } }],
    });
  }
  const where: WhereOptions =
    conditions.length > 0 ? { [Op.and]: conditions } : {};

  return await Venue.findAll({
    where,
    order: [[sortBy as string, order]] as Order,
    include: [{ model: Area, as: "area", attributes: ["name"] }],
  });
};

export const getAllAreas = async () => {
  return await Area.findAll({ order: [["name", "ASC"]] });
};
