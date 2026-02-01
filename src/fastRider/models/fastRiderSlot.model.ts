import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "sequelize";
import db from "../../config/db.config";

export interface FastRiderSlotModel extends Model<
  InferAttributes<FastRiderSlotModel>,
  InferCreationAttributes<FastRiderSlotModel>
> {
  id: CreationOptional<string>;
  venueId: string;
  startTime: Date;
  endTime: Date;
  capacity: number;
  remainingTickets: CreationOptional<number>;
  createdAt?: CreationOptional<Date>;
  updatedAt?: CreationOptional<Date>;
}

export const FastRiderSlot = db.sequelize.define<FastRiderSlotModel>(
  "FastRiderSlot",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    venueId: { type: DataTypes.UUID, allowNull: false },
    startTime: { type: DataTypes.DATE, allowNull: false },
    endTime: { type: DataTypes.DATE, allowNull: false },
    capacity: { type: DataTypes.INTEGER, defaultValue: 5 },
    remainingTickets: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "fast_rider_slots", timestamps: true },
);
