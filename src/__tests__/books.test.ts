import request from "supertest";
import app from "../app";
import prisma from "../prisma";

beforeAll(async () => {
  await prisma.book.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("Books API (v1)", () => {
  let createdId: string;

  it("should create a book (POST /api/v1/books)", async () => {
    const payload = {
      titulo: "A Hora da Estrela",
      autor: "Clarice Lispector",
      isbn: "9788535930730",
      anoPublicacao: 1977,
      disponivel: true,
    };

    const res = await request(app).post("/api/v1/books").send(payload);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.titulo).toBe(payload.titulo);
    createdId = res.body.id;
  });

  it("should list books (GET /api/v1/books)", async () => {
    const res = await request(app).get("/api/v1/books");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  it("should get one book (GET /api/v1/books/:id)", async () => {
    const res = await request(app).get(`/api/v1/books/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  it("should update a book (PUT /api/v1/books/:id)", async () => {
    const res = await request(app).put(`/api/v1/books/${createdId}`).send({ disponivel: false });
    expect(res.status).toBe(200);
    expect(res.body.disponivel).toBe(false);
  });

  it("should delete a book (DELETE /api/v1/books/:id)", async () => {
    const res = await request(app).delete(`/api/v1/books/${createdId}`);
    expect(res.status).toBe(204);
  });
});
