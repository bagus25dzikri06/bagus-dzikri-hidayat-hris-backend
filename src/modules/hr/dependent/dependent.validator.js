// src/modules/region/region.validator.js 
const { z } = require('zod');

const firstName = z
  .string({ error: (iss) => (iss.input === undefined ? 'first_name wajib diisi' : 'first_name harus berupa teks') })
  .trim()
  .min(1, 'first_name tidak boleh kosong')
  .max(50, 'first_name maksimal 50 karakter');

const lastName = z
  .string({ error: (iss) => (iss.input === undefined ? 'last_name wajib diisi' : 'last_name harus berupa teks') })
  .trim()
  .min(1, 'last_name tidak boleh kosong')
  .max(50, 'last_name maksimal 50 karakter');

const relationship = z
  .string({ error: (iss) => (iss.input === undefined ? 'relationship wajib diisi' : 'relationship harus berupa teks') })
  .trim()
  .min(1, 'relationship tidak boleh kosong')
  .max(25, 'relationship maksimal 25 karakter');

const dependentIdParam = z.object({
  id: z.coerce.number().int()
});

const listDependentQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['dependent_id', 'first_name']).default('dependent_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createDependentSchema = z.strictObject({ 
  dependent_id: z.coerce.number().int().min(1),
  first_name: firstName,
  last_name: lastName,
  relationship: relationship,
  employee_id: z.coerce.number().int().min(1),
});
const updateDependentSchema = z.strictObject({
  dependent_id: z.coerce.number().int().min(1),
  first_name: firstName,
  last_name: lastName,
  relationship: relationship,
  employee_id: z.coerce.number().int().min(1),
});

module.exports = { dependentIdParam, listDependentQuery, createDependentSchema, updateDependentSchema };