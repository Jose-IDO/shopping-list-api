"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const crypto_1 = require("crypto");
const items = [];
const createSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'name is required'),
    quantity: zod_1.z.string().optional(),
    purchased: zod_1.z.boolean().optional(),
    notes: zod_1.z.string().optional()
});
const updateSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    quantity: zod_1.z.string().optional(),
    purchased: zod_1.z.boolean().optional(),
    notes: zod_1.z.string().optional()
}).refine(obj => Object.keys(obj).length > 0, { message: 'At least one field must be provided' });
class ApiError extends Error {
    constructor(code, message) {
        super(message);
        this.code = code;
    }
}
const router = (0, express_1.Router)();
// POST /items - Create a new item
router.post('/', (req, res, next) => {
    try {
        const parsed = createSchema.parse(req.body);
        const now = new Date().toISOString();
        const item = {
            id: (0, crypto_1.randomUUID)(),
            name: parsed.name,
            quantity: parsed.quantity,
            purchased: parsed.purchased ?? false,
            notes: parsed.notes,
            createdAt: now,
            updatedAt: now
        };
        items.push(item);
        res.status(201).json({ success: true, data: item });
    }
    catch (e) {
        if (e?.issues?.[0]?.message)
            return next(new ApiError(400, e.issues[0].message));
        next(e);
    }
});
// GET /items - Get all items
router.get('/', (_req, res) => {
    res.json({ success: true, data: items });
});
// GET /items/:id - Get a single item by ID
router.get('/:id', (req, res, next) => {
    const item = items.find(i => i.id === req.params.id);
    if (!item)
        return next(new ApiError(404, 'Item not found'));
    res.json({ success: true, data: item });
});
// PUT /items/:id - Update an item
router.put('/:id', (req, res, next) => {
    try {
        const parsed = updateSchema.parse(req.body);
        const idx = items.findIndex(i => i.id === req.params.id);
        if (idx === -1)
            return next(new ApiError(404, 'Item not found'));
        items[idx] = { ...items[idx], ...parsed, updatedAt: new Date().toISOString() };
        res.json({ success: true, data: items[idx] });
    }
    catch (e) {
        if (e?.issues?.[0]?.message)
            return next(new ApiError(400, e.issues[0].message));
        next(e);
    }
});
// DELETE /items/:id - Delete an item
router.delete('/:id', (req, res, next) => {
    const idx = items.findIndex(i => i.id === req.params.id);
    if (idx === -1)
        return next(new ApiError(404, 'Item not found'));
    items.splice(idx, 1);
    res.status(204).send();
});
// Error handling middleware
router.use((err, _req, res, _next) => {
    const code = err.code && Number.isInteger(err.code) ? err.code : 500;
    res.status(code).json({ success: false, error: { code, message: err.message || 'Internal Server Error' } });
});
exports.default = router;
//# sourceMappingURL=items.js.map