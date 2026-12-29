// src/modules/region/region.validator.js 
const { z } = require('zod');

const destination = z
  .string({ error: (iss) => (iss.input === undefined ? 'destination wajib diisi' : 'destination harus berupa teks') })
  .trim()
  .min(1, 'destination tidak boleh kosong')
  .max(100, 'destination maksimal 1000 karakter');

const purpose = z
  .string({ error: (iss) => (iss.input === undefined ? 'purpose wajib diisi' : 'purpose harus berupa teks') })
  .trim()
  .min(1, 'purpose tidak boleh kosong')
  .max(255, 'purpose maksimal 255 karakter');

const status = z
  .string({ error: (iss) => (iss.input === undefined ? 'status wajib diisi' : 'status harus berupa teks') })
  .trim()
  .min(1, 'status tidak boleh kosong')
  .max(20, 'status maksimal 20 karakter')
  .default('Planned');

const businessTripIdParam = z.object({
  id: z.coerce.number().int()
});

const listBusinessTripQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['trip_id', 'destination', 'start_date']).default('trip_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createBusinessTripSchema = z.strictObject({ 
  trip_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  destination: destination,
  start_date: z.iso.date(),
  end_date: z.iso.date(),
  purpose: purpose,
  total_budget: z.coerce.number().multipleOf(0.01),
  status: status
});
const updateBusinessTripSchema = z.strictObject({
  trip_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  destination: destination,
  start_date: z.iso.date(),
  end_date: z.iso.date(),
  purpose: purpose,
  total_budget: z.coerce.number().multipleOf(0.01),
  status: status
});

module.exports = { businessTripIdParam, listBusinessTripQuery, createBusinessTripSchema, updateBusinessTripSchema };