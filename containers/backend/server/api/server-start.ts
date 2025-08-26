import { getEnv } from "@/api/env";
import { buildServer } from "./server";

const start = async () => {
  const server = await buildServer();

  try {
    await server.listen({ port: Number(getEnv().PORT), host: getEnv().HOST }); // listen on all interfaces, this will make your server accessible from other devices
    console.log(
      `Server is running on http://${getEnv().HOST}:${getEnv().PORT}`,
    );
    console.log(
      `API documentation available at http://${getEnv().HOST}:${getEnv().PORT}/docs`,
    );
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
