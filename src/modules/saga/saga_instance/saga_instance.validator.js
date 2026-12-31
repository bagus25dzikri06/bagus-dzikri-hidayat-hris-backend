// src/modules/region/region.validator.js 
const { z } = require('zod');

const domainContext = z
  .string({ error: (iss) => (iss.input === undefined ? 'domain_context wajib diisi' : 'domain_context harus berupa teks') })
  .trim()
  .min(1, 'domain_context tidak boleh kosong')
  .max(50, 'domain_context maksimal 50 karakter');

const referenceId = z
  .string({ error: (iss) => (iss.input === undefined ? 'reference_id wajib diisi' : 'reference_id harus berupa teks') })
  .trim()
  .min(1, 'reference_id tidak boleh kosong')
  .max(100, 'reference_id maksimal 100 karakter');

const status = z
  .string({ error: (iss) => (iss.input === undefined ? 'status wajib diisi' : 'status harus berupa teks') })
  .trim()
  .min(1, 'status tidak boleh kosong')
  .max(20, 'status maksimal 20 karakter')
  .default('IN PROGRESS');

const currentStepCode = z
  .string({ error: (iss) => (iss.input === undefined ? 'current_stop_code wajib diisi' : 'current_stop_code harus berupa teks') })
  .trim()
  .min(1, 'current_stop_code tidak boleh kosong')
  .max(50, 'current_stop_code maksimal 50 karakter');

const sagaInstanceIdParam = z.object({
  id: z.coerce.number().int()
});

const listSagaInstanceQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['saga_id', 'domain_context', 'status']).default('saga_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createSagaInstanceSchema = z.strictObject({ 
  saga_id: z.uuid(),
  domain_context: domainContext,
  reference_id: referenceId,
  status: status,
  current_step_code: currentStepCode
});
const updateSagaInstanceSchema = z.strictObject({
  saga_id: z.uuid(),
  domain_context: domainContext,
  reference_id: referenceId,
  status: status,
  current_step_code: currentStepCode
});

module.exports = { sagaInstanceIdParam, listSagaInstanceQuery, createSagaInstanceSchema, updateSagaInstanceSchema };