const { z } = require('zod');

const coerceNumber = (schema) =>
    z.preprocess((val) => {
        if (typeof val === "string" && val.trim() !== "") return Number(val);
        return val;
    }, schema);

const createProductSchema = z.object({
    name: z.string().min(3).max(100),
    description: z.string().max(500).optional(),
    price: coerceNumber(z.number().positive()),
    stock: coerceNumber(z.number().int().nonnegative()),
});

const updateProductSchema = createProductSchema.partial();

const idParamSchema = z.object({ id: z.string().uuid() });

module.exports = { createProductSchema, updateProductSchema, idParamSchema };
