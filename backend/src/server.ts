import app from "./app.js";
import { Config } from "./config/index.js";
import { connectDatabase, disconnectDatabase } from "./database/connection.js";
import { Logger } from "./utils/logger.js";

async function bootstrap() {
  try {
    await connectDatabase();

    const server = app.listen(Config.port, () => {
      Logger.info(`=======================================================`);
      Logger.info(`🚀 Enterprise HRMS Backend Server running`);
      Logger.info(`📡 Port: ${Config.port}`);
      Logger.info(`🌍 Environment: ${Config.nodeEnv}`);
      Logger.info(`🔗 API Base: http://localhost:${Config.port}${Config.apiPrefix}`);
      Logger.info(`🩺 Health Check: http://localhost:${Config.port}${Config.apiPrefix}/health`);
      Logger.info(`=======================================================`);
    });

    const shutdown = async (signal: string) => {
      Logger.warn(`Received ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        Logger.info("HTTP server closed. Exiting process.");
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    Logger.error("Fatal error starting Enterprise HRMS server:", error);
    process.exit(1);
  }
}

bootstrap();
