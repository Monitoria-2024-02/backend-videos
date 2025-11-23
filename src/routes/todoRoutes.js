import { Router } from "express";
import * as todoController from "../controllers/todoControllers.js";

const router = Router();

router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.toggleTodo);
router.delete('/:id', todoController.deleteTodo);

export default router;