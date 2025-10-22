import { Request, Response, NextFunction } from 'express';

export const notFoundHandler = (req: Request, res: Response): Response => {
  return res.status(404).json({ error: "Endpoint not found" });
};

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): Response => {
  console.error(err.stack);
  return res.status(500).json({ error: "Internal server error" });
};