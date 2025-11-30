import prisma from "../prisma";

export const bookRepository = {
  create: (data: any) => prisma.book.create({ data }),
  findAll: () => prisma.book.findMany(),
  findById: (id: string) => prisma.book.findUnique({ where: { id } }),
  update: (id: string, data: any) =>
    prisma.book.update({
      where: { id },
      data,
    }),
  delete: (id: string) =>
    prisma.book.delete({
      where: { id },
    }),
};

