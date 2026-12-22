import { Router } from 'express';
import type { TodoService } from '../application/todo-service.ts';
import { parseCreateBody, parseUpdateBody } from './todo-requests.ts';

export function createTodoRouter(todoService: TodoService): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await todoService.list());
  });

  router.post('/', async (req, res) => {
    const { title } = parseCreateBody(req.body);
    res.status(201).json(await todoService.add(title));
  });

  router.patch('/:id', async (req, res) => {
    const changes = parseUpdateBody(req.body);
    res.json(await todoService.update(req.params.id, changes));
  });

  router.delete('/:id', async (req, res) => {
    await todoService.remove(req.params.id);
    res.status(204).end();
  });

  return router;
}
