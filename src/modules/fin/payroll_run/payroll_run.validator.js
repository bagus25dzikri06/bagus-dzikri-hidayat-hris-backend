// src/modules/region/region.validator.js 
const { z } = require('zod');

const runCode = z
  .string({ error: (iss) => (iss.input === undefined ? 'run_code wajib diisi' : 'run_code harus berupa teks') })
  .trim()
  .min(1, 'run_code tidak boleh kosong')
  .max(30, 'run_code maksimal 30 karakter');

const currentYear = new Date().getFullYear();

const periodYear = z
  .number({
    required_error: "period_year is required",
    invalid_type_error: "period_year must be a number",
  })
  .int("period_year must be a whole number")
  .min(1900, "period_year must be 1900 or later")
  .max(currentYear, `period_year cannot be greater than ${currentYear}`);

const description = z
  .string({ error: (iss) => (iss.input === undefined ? 'description wajib diisi' : 'description harus berupa teks') })
  .trim()
  .min(1, 'description tidak boleh kosong')
  .max(255, 'description maksimal 255 karakter');

const runType = z
  .string({ error: (iss) => (iss.input === undefined ? 'run_type wajib diisi' : 'run_type harus berupa teks') })
  .trim()
  .min(1, 'run_type tidak boleh kosong')
  .max(20, 'run_type maksimal 20 karakter')
  .default('REGULAR');

const status = z
  .string({ error: (iss) => (iss.input === undefined ? 'status wajib diisi' : 'status harus berupa teks') })
  .trim()
  .min(1, 'status tidak boleh kosong')
  .max(20, 'status maksimal 20 karakter')
  .default('DRAFT');

const payrollRunIdParam = z.object({
  id: z.string()
});

const listPayrollRunQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['run_id', 'period_month', 'period_year']).default('run_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createPayrollRunSchema = z.strictObject({ 
  run_id: z.string().uuid({ version: "v4", message: "Invalid UUID format" }).default(() => crypto.randomUUID()),
  run_code: runCode,
  period_month: z.int().min(1).max(12),
  period_year: periodYear,
  description: description,
  department_id: z.number().int().nullable(),
  run_type: runType,
  status: status,
  total_employees: z.int().positive().default(0),
  total_gross: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_deduction: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_net: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_paid: z.int().positive().default(0),
  saga_id: z.uuid(),
  started_at: z.coerce.date(),
  completed_at: z.coerce.date(),
  approved_at: z.coerce.date(),
  paid_at: z.coerce.date(),
  generated_by: z.coerce.number().int().min(1),
  approved_by: z.coerce.number().int().min(1),
  completed_by: z.coerce.number().int().min(1),
  cancel_reason: z.string(),
  notes: z.string()
});
const updatePayrollRunSchema = z.strictObject({
  run_id: z.string().uuid({ version: "v4", message: "Invalid UUID format" }).default(() => crypto.randomUUID()),
  run_code: runCode,
  period_month: z.int().min(1).max(12),
  period_year: periodYear,
  description: description,
  department_id: z.number().int().nullable(),
  run_type: runType,
  status: status,
  total_employees: z.int().positive().default(0),
  total_gross: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_deduction: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_net: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  total_paid: z.int().positive().default(0),
  saga_id: z.uuid(),
  started_at: z.coerce.date(),
  completed_at: z.coerce.date(),
  approved_at: z.coerce.date(),
  paid_at: z.coerce.date(),
  generated_by: z.coerce.number().int().min(1),
  approved_by: z.coerce.number().int().min(1),
  completed_by: z.coerce.number().int().min(1),
  cancel_reason: z.string(),
  notes: z.string()
});

module.exports = { payrollRunIdParam, listPayrollRunQuery, createPayrollRunSchema, updatePayrollRunSchema };