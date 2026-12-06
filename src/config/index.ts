import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.join(process.cwd(), ".env") });

export const ENV_CONFIG = {
  BACKEND_URL: process.env.NEXT_PUBLIC_API_URL,
};
