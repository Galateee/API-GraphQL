import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './resolvers/resolvers.js';
import { initDatabase } from './db/database.js';

// Initialiser la base de données
await initDatabase();

// Créer une instance d'Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Démarrer le serveur
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Serveur GraphQL prêt à l'adresse : ${url}`);
console.log(`Explorez l'API avec Apollo Studio à : ${url}`);
