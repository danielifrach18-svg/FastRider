import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../../config/db.config";

export interface AreaModel extends Model<
  InferAttributes<AreaModel>,
  InferCreationAttributes<AreaModel>
> {
  id: CreationOptional<string>;
  name: string;
  createdAt?: CreationOptional<Date>;
  updatedAt?: CreationOptional<Date>;
}

export const Area = db.sequelize.define<AreaModel>(
  "Area",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
  },
  {
    tableName: "areas",
    timestamps: true,
  },
);
