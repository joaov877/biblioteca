import { z } from "zod";

export const createBookSchema = z.object({
  titulo: z.string().min(2),
  autor: z.string().min(2),
  isbn: z.string().length(13),
  anoPublicacao: z.number().min(1500).max(new Date().getFullYear()),
  disponivel: z.boolean(),
});

export const updateBookSchema = createBookSchema.partial();
