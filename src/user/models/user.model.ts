import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import db from "../../config/db.config";

export interface UserModel extends Model<
  InferAttributes<UserModel>,
  InferCreationAttributes<UserModel>
> {
  id: CreationOptional<string>;
  name: string;
  phoneNumber: string;
  verificationCode?: CreationOptional<string | null>;
  codeExpiresAt?: CreationOptional<Date | null>;
  lastCodeSentAt?: CreationOptional<Date | null>;
  createdAt?: CreationOptional<Date>;
  updatedAt?: CreationOptional<Date>;
}

export const User = db.sequelize.define<UserModel>(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    phoneNumber: { type: DataTypes.STRING, unique: true, allowNull: false },
    verificationCode: { type: DataTypes.STRING, allowNull: true },
    codeExpiresAt: { type: DataTypes.DATE, allowNull: true },
    lastCodeSentAt: { type: DataTypes.DATE, allowNull: true },
  },
  {
    tableName: "users",
    timestamps: true,
  },
);
