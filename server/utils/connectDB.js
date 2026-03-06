import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME || "gym_system",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "satish",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("connected mysql successfully");
  } catch (error) {
    console.log(error || "mysql not connected");
    throw error;
  }
};

export default sequelize;
