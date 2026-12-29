// src/modules/region/region.validator.js 
const { z } = require('zod');

const jobTitle = z
  .string({ error: (iss) => (iss.input === undefined ? 'job_title wajib diisi' : 'job_title harus berupa teks') })
  .trim()
  .min(1, 'job_title tidak boleh kosong')
  .max(35, 'job_title maksimal 35 karakter');

const jobIdParam = z.object({
  id: z.coerce.number().int()
});

const listJobsQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['job_id', 'job_title']).default('job_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createJobSchema = z.strictObject({ 
  job_id: z.coerce.number().int().min(1),
  job_title: jobTitle,
  min_salary: z.coerce.number().int().multipleOf(0.01),
  max_salary: z.coerce.number().int().multipleOf(0.01)
});
const updateJobSchema = z.strictObject({
  job_id: z.coerce.number().int().min(1),
  job_title: jobTitle,
  min_salary: z.coerce.number().int().multipleOf(0.01),
  max_salary: z.coerce.number().int().multipleOf(0.01)
});

module.exports = { jobIdParam, listJobsQuery, createJobSchema, updateJobSchema };