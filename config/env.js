import { config } from "dotenv";

config({
  path: `.env.${process.env.NODE_ENV || "dev"}.local`,
  quiet:true
});

export const  {PORT ,NODE_ENV,DB_URI,JWT_SECRET,JWT_EXPIRY,ARCJET_KEY,ARCJET_ENV,QSTASH_TOKEN,QSTASH_URL} = process.env;