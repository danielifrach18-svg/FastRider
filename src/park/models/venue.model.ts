import {
  CreationOptional,
  DataTypes,
  ForeignKey,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../../config/db.config";

export interface VenueModel extends Model<
  InferAttributes<VenueModel>,
  InferCreationAttributes<VenueModel>
> {
  id: CreationOptional<string>;
  name: string;
  type: "attraction" | "food_stand" | "restaurant";
  waitTime: number;
  rating: number;
  isFastRiderSupported: boolean;
  areaId: ForeignKey<string>;
  createdAt?: CreationOptional<Date>;
  updatedAt?: CreationOptional<Date>;
}

export const Venue = db.sequelize.define<VenueModel>(
  "Venue",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    type: {
      type: DataTypes.ENUM("attraction", "food_stand", "restaurant"),
      allowNull: false,
    },
    waitTime: { type: DataTypes.INTEGER, defaultValue: 0 },
    rating: { type: DataTypes.FLOAT, defaultValue: 0 },
    isFastRiderSupported: { type: DataTypes.BOOLEAN, defaultValue: false },
    areaId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "areas", key: "id" },
    },
  },
  {
    tableName: "venues",
    timestamps: true,
  },
);
