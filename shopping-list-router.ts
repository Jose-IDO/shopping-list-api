import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { randomUUID } from 'crypto';

type Item = {
  id: string;
  name: string;
  quantity?: string;
  purchased: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

const items: Item[] = [];

const createSchema = z.object({
  name: z.string().min(1, 'name is required'),
  quantity: z.string().optional(),
  purchased: z.boolean().optional(),
  notes: z.string().optional()
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  quantity: z.string().optional(),
  purchased: z.boolean().optional(),
  notes: z.string().optional()
}).refine(obj => Object.keys(obj).length > 0, { message: 'At least one field must be provided' });

class ApiError extends Error {
  code: number;
  constructor(code: number, message: string) {
    super(message);
    this.code = code;
  }
}

const router = Router();

router.post('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createSchema.parse(req.body);
    const now = new Date().toISOString();
    const item: Item = {
      id: randomUUID(),
      name: parsed.name,
      quantity: parsed.quantity,
      purchased: parsed.purchased ?? false,
      notes: parsed.notes,
      createdAt: now,
      updatedAt: now
    };
    items.push(item);
    res.status(201).json({ success: true, data: item });
  } catch (e: any) {
    if (e?.issues?.[0]?.message) return next(new ApiError(400, e.issues[0].message));
    next(e);
  }
});

router.get('/', (_req: Request, res: Response) => {
  res.json({ success: true, data: items });
});

router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const item = items.find(i => i.id === req.params.id);
  if (!item) return next(new ApiError(404, 'Item not found'));
  res.json({ success: true, data: item });
});

router.put('/:id', (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = updateSchema.parse(req.body);
    const idx = items.findIndex(i => i.id === req.params.id);
    if (idx === -1) return next(new ApiError(404, 'Item not found'));
    items[idx] = { ...items[idx], ...parsed, updatedAt: new Date().toISOString() };
    res.json({ success: true, data: items[idx] });
  } catch (e: any) {
    if (e?.issues?.[0]?.message) return next(new ApiError(400, e.issues[0].message));
    next(e);
  }
});

router.delete('/:id', (req: Request, res: Response, next: NextFunction) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) return next(new ApiError(404, 'Item not found'));
  items.splice(idx, 1);
  res.status(204).send();
});

router.use((_req, _res, next) => next(new ApiError(404, 'Not Found')));

router.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const code = err.code && Number.isInteger(err.code) ? err.code : 500;
  res.status(code).json({ success: false, error: { code, message: err.message || 'Internal Server Error' } });
});

export default router;
