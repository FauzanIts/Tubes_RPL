// backend/src/server.js
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './typeDefs.js';
import { resolvers } from './resolvers.js';
import { createContext } from './context.js';

const app = express();
app.use(cors());
app.use(express.json());

const server = new ApolloServer({
  typeDefs,
  resolvers
});

const PORT = process.env.PORT || 4000;

async function start() {
  await server.start();
  app.use('/graphql', expressMiddleware(server, { context: createContext }));
  app.get('/', (_, res) => res.send('ATM Palu GraphQL API'));
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

start();
