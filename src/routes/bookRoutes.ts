import { Router } from "express";
import { bookController } from "../controllers/bookController";
import { validate } from "../middlewaresv/errorHandler";
import { createBookSchema, updateBookSchema } from "../validators/bookValidator";

const router = Router();

router.get("/", bookController.list);
router.get("/:id", bookController.get);
router.post("/", validate(createBookSchema), bookController.create);
router.put("/:id", validate(updateBookSchema), bookController.update);
router.delete("/:id", bookController.remove);

export default router;
