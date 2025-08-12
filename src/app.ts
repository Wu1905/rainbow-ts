import { app } from "@/base/utils/controller-utils"
import { logger } from "@/base/utils/logger-utils";
import '@/rainbow/controller/rainbow-controller';

app.listen({ host: "0.0.0.0", port: Number(process.env.HTTP_PORT) }, (err, address) => {
  if (err) {
    console.error("Failed to start server: " + err.message, { error: err });
    process.exit(1);
  } else {
    logger.info(`Server started at ${address}`);
  }
});