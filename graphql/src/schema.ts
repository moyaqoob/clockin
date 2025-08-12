import { makeExecutableSchema } from '@graphql-tools/schema';
import resolver from './resolver/index';

const typeDefs = `#graphql
  type User {
    id: ID!
    auth0Id: String!
    name: String!
    email: String!
  }

  type Shift {
    id: ID!
    startedAt: String!
    endedAt: String
    user: User!
  }

  type Query {
    me: User
    activeShifts(locationId: String!): [Shift!]!
  }
`;

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});
