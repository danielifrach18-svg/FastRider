import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../../config/db.config";

export interface FastRiderTicketModel extends Model<
  InferAttributes<FastRiderTicketModel>,
  InferCreationAttributes<FastRiderTicketModel>
> {
  id: CreationOptional<string>;
  userId: string;
  slotId: string;
  status: CreationOptional<"active" | "used" | "cancelled">;
  createdAt?: CreationOptional<Date>;
  updatedAt?: CreationOptional<Date>;
}

export const FastRiderTicket = db.sequelize.define<FastRiderTicketModel>(
  "FastRiderTicket",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: { type: DataTypes.UUID, allowNull: false },
    slotId: { type: DataTypes.UUID, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "active" },
  },
  { tableName: "fast_rider_tickets", timestamps: true },
);
