import "dotenv/config";
import app from "./app";
import logger from "./config/logger";
import db from "./config/db.config";
import "./models/index";
import { seedDatabase } from "./db/seedDatabase";

const PORT = process.env.PORT || 3000;

const bootstrap = async () => {
  try {
    await db.sequelize.authenticate();
    await db.sequelize.sync({ force: false });
    logger.info("Database connected successfully");
    await seedDatabase();

    app.listen(PORT, () => {
      logger.info(`Server listening on port: ${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to initialize app:", error);
    process.exit(1);
  }
};

bootstrap();
