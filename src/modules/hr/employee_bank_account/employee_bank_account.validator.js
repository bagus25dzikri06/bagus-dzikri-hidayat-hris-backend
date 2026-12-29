// src/modules/region/region.validator.js 
const { z } = require('zod');

const bankName = z
  .string({ error: (iss) => (iss.input === undefined ? 'bank_name wajib diisi' : 'bank_name harus berupa teks') })
  .trim()
  .min(1, 'bank_name tidak boleh kosong')
  .max(50, 'bank_name maksimal 50 karakter');

const bankCode = z
  .string({ error: (iss) => (iss.input === undefined ? 'bank_code wajib diisi' : 'bank_code harus berupa teks') })
  .trim()
  .min(1, 'bank_code tidak boleh kosong')
  .max(10, 'bank_code maksimal 10 karakter');

const accountNumber = z
  .string({ error: (iss) => (iss.input === undefined ? 'account_number wajib diisi' : 'account_number harus berupa teks') })
  .trim()
  .min(1, 'account_number tidak boleh kosong')
  .max(34, 'account_number maksimal 34 karakter');

const accountHolderName = z
  .string({ error: (iss) => (iss.input === undefined ? 'account_holder_name wajib diisi' : 'account_holder_name harus berupa teks') })
  .trim()
  .min(1, 'account_holder_name tidak boleh kosong')
  .max(100, 'account_holder_name maksimal 20 karakter');

const bankAccountIdParam = z.object({
  id: z.coerce.number().int()
});

const listBankAccountQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['bank_account_id', 'bank_code']).default('bank_account_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createBankAccountSchema = z.strictObject({ 
  bank_account_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  bank_name: bankName,
  bank_code: bankCode,
  account_number: accountNumber,
  account_holder_name: accountHolderName,
  is_primary: z.boolean().default(true),
  is_verified: z.boolean().default(false)
});
const updateBankAccountSchema = z.strictObject({
  bank_account_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  bank_name: bankName,
  bank_code: bankCode,
  account_number: accountNumber,
  account_holder_name: accountHolderName,
  is_primary: z.boolean().default(true),
  is_verified: z.boolean().default(false)
});

module.exports = { bankAccountIdParam, listBankAccountQuery, createBankAccountSchema, updateBankAccountSchema };