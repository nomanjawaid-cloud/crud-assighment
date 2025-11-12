import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { createUserModel } from "../models/userSchema.js";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    port: process.env.DB_PORT,
    logging: console.log,
  }
);

let UserModel = null;

export const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    UserModel = await createUserModel(sequelize);

    await sequelize.sync({ alter: true });
    console.log("Tables synced successfully");
  } catch (err) {
    console.error("Unable to connect to DB:", err);
  }
};

// Export a function to safely get the model
export const getUserModel = () => {
  if (!UserModel) throw new Error("UserModel is not initialized yet");
  return UserModel;
};
