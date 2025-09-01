import { createYoga } from 'graphql-yoga'
import { PrismaClient } from '@prisma/client'
import { buildSchema } from 'graphql'

const prisma = new PrismaClient()

const typeDefs = /* GraphQL */ `
  type Query {
    users: [User!]
    accounts: [Account!]
    transactions: [Transaction!]
    account(id: String!): Account
  }

  type Mutation {
    createUser(email: String!, name: String): User!
    createAccount(name: String!, userId: String!): Account!
    createTransaction(description: String, amount: Float!, type: TransactionType!, category: String!, date: String!, accountId: String!): Transaction!
  }

  type User {
    id: String!
    createdAt: String!
    updatedAt: String!
    email: String!
    name: String
    accounts: [Account!]
  }

  type Account {
    id: String!
    createdAt: String!
    updatedAt: String!
    name: String!
    balance: Float!
    userId: String!
    user: User!
    transactions: [Transaction!]
  }

  enum TransactionType {
    INCOME
    EXPENSE
  }

  type Transaction {
    id: String!
    createdAt: String!
    updatedAt: String!
    description: String
    amount: Float!
    type: TransactionType!
    category: String!
    date: String!
    accountId: String!
    account: Account!
  }
`

const resolvers = {
  Query: {
    users: () => prisma.user.findMany({ include: { accounts: true } }),
    accounts: () => prisma.account.findMany({ include: { user: true, transactions: true } }),
    transactions: () => prisma.transaction.findMany({ include: { account: true } }),
    account: (_parent, args) => prisma.account.findUnique({ where: { id: args.id }, include: { user: true, transactions: true } }),
  },
  Mutation: {
    createUser: (_parent, args) => prisma.user.create({ data: args }),
    createAccount: (_parent, args) => prisma.account.create({ data: args }),
    createTransaction: (_parent, args) => prisma.transaction.create({ data: { ...args, date: new Date(args.date) } }),
  },
}

const { handleRequest } = createYoga({
  schema: buildSchema(typeDefs),
  resolvers,
  fetchAPI: {
    Response,
  },
})

export { handleRequest as GET, handleRequest as POST }
