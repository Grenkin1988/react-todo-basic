import express from 'express';
import type { Express } from 'express';
import type { TodoService } from '../application/todo-service.ts';
import { handleError } from './error-handler.ts';
import { createTodoRouter } from './todo-router.ts';

export function createApp(todoService: TodoService): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());
  app.use('/api/todos', createTodoRouter(todoService));
  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found.' });
  });
  app.use(handleError);
  return app;
}
