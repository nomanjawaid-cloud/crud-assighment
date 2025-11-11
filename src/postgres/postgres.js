// import { Sequelize } from "sequelize";
// import { createUserModel } from "../model/userSchema.js";

// const sequelize = new Sequelize("database", "username", "password", {
//   host: "localhost",
//   dialect: "postgres",
// });

// let UserModel = null;

// const connection = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log(" Connection has been established successfully.");

//     UserModel = await createUserModel(sequelize);

//     await sequelize.sync();
//     console.log("Database synced");
//   } catch (error) {
//     console.error(" Unable to connect to the database:", error);
//   }
// };

// export { connection, UserModel };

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
  }
);
let UserModel = null;

const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log(" 👍 Connection has been established successfully.");

    UserModel = await createUserModel(sequelize);

    await sequelize.sync();
    console.log(" Database synced");
  } catch (error) {
    console.error(" Unable to connect to the database:", error);
  }
};

export { connection, UserModel };
