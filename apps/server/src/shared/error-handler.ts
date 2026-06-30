import type { ErrorRequestHandler, Request, Response, NextFunction } from 'express';

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err.statusCode ?? 500;
  res.status(status).json({
    success: false,
    message: err.message ?? 'Internal Server Error',
    data: null,
  });
};

export class HttpError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}
