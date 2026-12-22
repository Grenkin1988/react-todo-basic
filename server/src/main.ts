import { TodoService } from './application/todo-service.ts';
import { InMemoryTodoRepository } from './infrastructure/in-memory-todo-repository.ts';
import { seedTodos } from './infrastructure/seed-todos.ts';
import { createApp } from './presentation/app.ts';

const HOST = '127.0.0.1';
const PORT = 3001;

const repository = new InMemoryTodoRepository(seedTodos);
const app = createApp(new TodoService(repository));

app.listen(PORT, HOST, (error) => {
  if (error) {
    throw error;
  }
  console.log(`API listening on http://${HOST}:${PORT}`);
});
