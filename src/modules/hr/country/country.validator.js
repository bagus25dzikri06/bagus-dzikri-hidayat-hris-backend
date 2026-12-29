// src/modules/region/region.validator.js 
const { z } = require('zod');

const countryId = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_id wajib diisi' : 'country_id harus berupa teks') })
  .trim()
  .min(1, 'country_id tidak boleh kosong')
  .max(25, 'country_id maksimal 25 karakter');

const countryName = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_name wajib diisi' : 'country_name harus berupa teks') })
  .trim()
  .min(1, 'country_name tidak boleh kosong')
  .max(40, 'country_name maksimal 40 karakter');

const countryIdParam = z.object({
  id: z
  .string({ error: (iss) => (iss.input === undefined ? 'country_id wajib diisi' : 'country_id harus berupa teks') })
  .trim()
  .min(1, 'country_id tidak boleh kosong')
  .max(25, 'country_id maksimal 25 karakter'),
});

const listCountriesQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['country_id', 'country_name']).default('country_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createCountrySchema = z.strictObject({ 
  country_id: countryId,
  country_name: countryName,
  region_id: z.coerce.number().int().min(1)
});
const updateCountrySchema = z.strictObject({
  country_id: countryId,
  country_name: countryName,
  region_id: z.coerce.number().int().min(1)
});

module.exports = { countryIdParam, listCountriesQuery, createCountrySchema, updateCountrySchema };