

import { sql } from "drizzle-orm";
import { db } from "./database/index.js";
import authRoutes from "./routes/auth-routes.js";
import userRoutes from "./routes/user-routes.js";
import { checkForEnvVariable } from "./utils/check-env-variable.js";
var express = require('express')
var cors = require('cors')
require('dotenv').config()


const app = express();
app.use(express.json());

const CORS_ORIGIN = checkForEnvVariable("CORS_ORIGIN");
const SERVER_PORT = checkForEnvVariable("SERVER_PORT");
const DATABASE_PORT = process.env["DATABASE_PORT"];

app.use(cors({ origin: CORS_ORIGIN }));
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

app.get("/health", async (_request, response) => {
  try {
    const healthCheck = await db.execute(
      sql`SELECT 'Hello from Express and PostgreSQL!' AS greeting, current_database(), current_user, version()`,
    );
    response.status(200).json({ message: healthCheck.rows });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(SERVER_PORT, () => {
  console.log(
    `Express is running at port ${SERVER_PORT}. PostgreSQL is running at port ${DATABASE_PORT}. Go to http://localhost:${SERVER_PORT}/health for some diagnostic information!`,
  );
});
