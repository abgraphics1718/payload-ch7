import 'dotenv/config';
import { buildConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { Users } from './collections/Users';
import { Posts } from './collections/Posts';


console.log("DB:", process.env.DATABASE_URI);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001',

  secret: process.env.PAYLOAD_SECRET || 'mysupersecret',

  db: mongooseAdapter({
    url: process.env.DATABASE_URI as string,
  }),

  collections: [Users, Posts],

  cors: [
    'http://localhost:3000',
    'http://localhost:3001',
  ],
});