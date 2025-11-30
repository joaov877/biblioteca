import { Request, Response } from "express";
import { bookRepository } from "../repositories/bookRepository";

export const bookController = {
  
  async create(req: Request, res: Response) {
    const created = await bookRepository.create(req.body);
    return res.status(201).json(created);
  },

  async list(req: Request, res: Response) {
    const books = await bookRepository.findAll();
    return res.json(books);
  },

  async get(req: Request, res: Response) {
    const book = await bookRepository.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    return res.json(book);
  },

  async update(req: Request, res: Response) {
    try {
      const updated = await bookRepository.update(req.params.id, req.body);
      return res.json(updated);
    } catch {
      return res.status(404).json({ error: "Book not found" });
    }
  },

  async remove(req: Request, res: Response) {
    try {
      await bookRepository.delete(req.params.id);
      return res.status(204).send();
    } catch {
      return res.status(404).json({ error: "Book not found" });
    }
  },

};
