// src/modules/region/region.validator.js 
const { z } = require('zod');

const externalRefNo = z
  .string({ error: (iss) => (iss.input === undefined ? 'external_ref_no wajib diisi' : 'external_ref_no harus berupa teks') })
  .trim()
  .min(1, 'external_ref_no tidak boleh kosong')
  .max(100, 'external_ref_no maksimal 100 karakter');

const sourceAccountNo = z
  .string({ error: (iss) => (iss.input === undefined ? 'source_account_no wajib diisi' : 'source_account_no harus berupa teks') })
  .trim()
  .min(1, 'source_account_no tidak boleh kosong')
  .max(34, 'source_account_no maksimal 34 karakter');

const fileChecksum = z
  .string({ error: (iss) => (iss.input === undefined ? 'file_checksum wajib diisi' : 'file_checksum harus berupa teks') })
  .trim()
  .min(1, 'file_checksum tidak boleh kosong')
  .max(128, 'file_checksum maksimal 128 karakter')
  .default('REGULAR');

const status = z
  .string({ error: (iss) => (iss.input === undefined ? 'status wajib diisi' : 'status harus berupa teks') })
  .trim()
  .min(1, 'status tidak boleh kosong')
  .max(20, 'status maksimal 20 karakter')
  .default('CREATED');

const payrollTransferBatchIdParam = z.object({
  id: z.string()
});

const listPayrollTransferBatchQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['transfer_batch_id', 'run_id', 'saga_id', 'bank_batch_id']).default('transfer_batch_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createPayrollTransferBatchSchema = z.strictObject({ 
  transfer_batch_id: z.string().uuid({ version: "v4", message: "Invalid UUID format" }).default(() => crypto.randomUUID()),
  run_id: z.string(),
  saga_id: z.string(),
  external_ref_no: externalRefNo,
  bank_batch_id: z.string(),
  source_account_no: sourceAccountNo,
  file_checksum: fileChecksum,
  total_records: z.int().positive().default(0),
  total_amount: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  success_records: z.int().positive().default(0),
  failed_records: z.int().positive().default(0),
  status: status,
  failure_record: z.string(),
  sent_at: z.coerce.date(),
  last_status_check_at: z.coerce.date(),
  completed_at: z.coerce.date()
});
const updatePayrollTransferBatchSchema = z.strictObject({
  transfer_batch_id: z.string().uuid({ version: "v4", message: "Invalid UUID format" }).default(() => crypto.randomUUID()),
  run_id: z.string(),
  saga_id: z.string(),
  external_ref_no: externalRefNo,
  bank_batch_id: z.string(),
  source_account_no: sourceAccountNo,
  file_checksum: fileChecksum,
  total_records: z.int().positive().default(0),
  total_amount: z.number().refine(
    (val) => Number.isFinite(val) && Math.abs(val * 100 - Math.round(val * 100)) < 1e-9,
    { message: "Must have at most 2 decimal places" }
  ).default(0),
  success_records: z.int().positive().default(0),
  failed_records: z.int().positive().default(0),
  status: status,
  failure_record: z.string(),
  sent_at: z.coerce.date(),
  last_status_check_at: z.coerce.date(),
  completed_at: z.coerce.date()
});

module.exports = { payrollTransferBatchIdParam, listPayrollTransferBatchQuery, createPayrollTransferBatchSchema, updatePayrollTransferBatchSchema };