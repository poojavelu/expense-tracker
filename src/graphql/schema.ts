import { createSchema } from 'graphql-yoga';
import type { Context } from '../graphql/context';

export const schema = createSchema<Context>({
  typeDefs: /* GraphQL */ `
    type Expense {
      id: ID!
      title: String!
      amount: Float!
      category: String!
      createdAt: String!
    }

    type Query {
      expenses: [Expense!]!
    }

    input AddExpenseInput {
      title: String!
      amount: Float!
      category: String!
    }

    type Mutation {
      addExpense(input: AddExpenseInput!): Expense!
      deleteExpense(id: ID!): Boolean!
    }
  `,
  resolvers: {
    Query: {
      expenses: (_parent, _args, ctx) =>
        ctx.prisma.expense.findMany({
          orderBy: { createdAt: 'desc' },
        }),
    },
    Mutation: {
      addExpense: async (_parent, { input }, ctx) => {
        const user = await ctx.prisma.user.upsert({
          where: { email: 'demo@example.com' },
          update: {},
          create: { email: 'demo@example.com', name: 'Demo User' },
        });

        return ctx.prisma.expense.create({
          data: {
            ...input,
            userId: user.id,
          },
        });
      },
      deleteExpense: async (_parent, { id }, ctx) => {
        await ctx.prisma.expense.delete({ where: { id } });
        return true;
      },
    },
  },
});
