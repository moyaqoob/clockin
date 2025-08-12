const resolvers = {
  Query: {
    me: async (_: any, __: any, ctx: any) => {
      if (!ctx.user) return null;
      return ctx.prisma.user.findUnique({
        where: { auth0Id: ctx.user.sub },
      });
    },
    activeShifts: (_: any, { locationId }: any, ctx: any) => {
      return ctx.prisma.shift.findMany({
        where: { locationId, endedAt: null },
        include: { user: true },
      });
    },
  },
};

export default resolvers;
