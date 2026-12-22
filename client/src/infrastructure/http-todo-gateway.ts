import type { TodoGateway } from '../application/todo-gateway.ts';
import type { Todo, TodoChanges } from '../domain/todo.ts';

const BASE_URL = '/api/todos';

export class HttpTodoGateway implements TodoGateway {
  async list(): Promise<Todo[]> {
    const response = await send('GET', BASE_URL);
    return response.json();
  }

  async add(title: string): Promise<Todo> {
    const response = await send('POST', BASE_URL, { title });
    return response.json();
  }

  async update(id: string, changes: TodoChanges): Promise<Todo> {
    const response = await send('PATCH', todoUrl(id), changes);
    return response.json();
  }

  async remove(id: string): Promise<void> {
    await send('DELETE', todoUrl(id));
  }
}

function todoUrl(id: string): string {
  return `${BASE_URL}/${encodeURIComponent(id)}`;
}

async function send(method: string, url: string, body?: unknown): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the server.');
  }
  if (!response.ok) {
    throw new Error(await readError(response));
  }
  return response;
}

async function readError(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'string') {
      return body.error;
    }
  } catch {
    // Not JSON: the response came from the dev proxy, not from the API.
  }
  return `Could not reach the server (status ${response.status}).`;
}
