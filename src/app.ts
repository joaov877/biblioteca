import express from "express";
import { bookRepository } from "./repositories/bookRepository";

const app = express();
app.use(express.json());

// POST
app.post("/api/v1/books", async (req, res) => {
  try {
    const book = await bookRepository.create(req.body);
    res.status(201).json(book);
  } catch (e) {
    res.status(400).json({ error: "Erro ao criar livro" });
  }
});

// GET all
app.get("/api/v1/books", async (_req, res) => {
  const books = await bookRepository.findAll();
  res.status(200).json(books);
});

// GET by id
app.get("/api/v1/books/:id", async (req, res) => {
  const book = await bookRepository.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Livro não encontrado" });
  res.status(200).json(book);
});

// PUT
app.put("/api/v1/books/:id", async (req, res) => {
  const updated = await bookRepository.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: "Livro não encontrado" });
  res.status(200).json(updated);
});

// DELETE
app.delete("/api/v1/books/:id", async (req, res) => {
  const removed = await bookRepository.delete(req.params.id);
  if (!removed) return res.status(404).json({ error: "Livro não encontrado" });
  res.status(204).send();
});

export default app;
