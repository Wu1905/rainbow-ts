import { app } from "@/base/utils/controller-utils"

app.listen({ host: "0.0.0.0", port: 4002 }, (err, address) => {
  if (err) {
    console.error("Failed to start server: " + err.message, { error: err });
    process.exit(1);
  } else {
    console.info(`Server started at ${address}`);
  }
});