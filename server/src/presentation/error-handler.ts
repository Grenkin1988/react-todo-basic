import type { ErrorRequestHandler } from 'express';
import { TodoNotFoundError, ValidationError } from '../domain/errors.ts';

// Express recognises error handlers by their four parameters.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ValidationError) {
    res.status(400).json({ error: error.message });
  } else if (error instanceof TodoNotFoundError) {
    res.status(404).json({ error: error.message });
  } else if (error?.expose === true && typeof error.status === 'number') {
    // Client errors raised by Express itself, such as malformed JSON.
    res.status(error.status).json({ error: error.message });
  } else {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong.' });
  }
};
