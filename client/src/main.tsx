import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HttpTodoGateway } from './infrastructure/http-todo-gateway.ts';
import { App } from './presentation/App.tsx';

const gateway = new HttpTodoGateway();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App gateway={gateway} />
  </StrictMode>,
);
