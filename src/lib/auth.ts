import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_CLIENT_URI as string);
const db = client.db("fixmate");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: ["customer", "technician", "admin"],
        input: true,
      },
      bio: {
        type: 'string',
        input: true
      },
      phone: {
        type: 'number',
        input: true
      },
      area: {
        type: 'string',
        input: true
      }
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
