import * as dotenv from "dotenv";
import { envSchema } from "../schemas/env.schema.js";
import z from "zod";

dotenv.config();

const { success, error, data } = envSchema.safeParse(process.env);

if (success === false) {
  console.error(
    " ❌  Invaild environment varibles \n ",
    z.prettifyError(error)
  );

  process.exit(1);
}

export const env = data;
