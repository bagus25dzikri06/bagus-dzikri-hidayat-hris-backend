// src/modules/region/region.validator.js 
const { z } = require('zod');

const streetAddress = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_id wajib diisi' : 'country_id harus berupa teks') })
  .trim()
  .min(1, 'country_id tidak boleh kosong')
  .max(25, 'country_id maksimal 25 karakter');

const postalCode = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_name wajib diisi' : 'country_name harus berupa teks') })
  .trim()
  .min(1, 'country_name tidak boleh kosong')
  .max(25, 'country_name maksimal 25 karakter');

const city = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_name wajib diisi' : 'country_name harus berupa teks') })
  .trim()
  .min(1, 'country_name tidak boleh kosong')
  .max(25, 'country_name maksimal 25 karakter');

const stateProvince = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_name wajib diisi' : 'country_name harus berupa teks') })
  .trim()
  .min(1, 'country_name tidak boleh kosong')
  .max(25, 'country_name maksimal 25 karakter');

const countryId = z.coerce.number().int().min(1);

const locationIdParam = z.object({
  id: z
  .string({ error: (iss) => (iss.input === undefined ? 'country_id wajib diisi' : 'country_id harus berupa teks') })
  .trim()
  .min(1, 'country_id tidak boleh kosong')
  .max(25, 'country_id maksimal 25 karakter'),
});

const listLocationsQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['country_id', 'country_name']).default('region_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createLocationSchema = z.strictObject({ 
  street_address: streetAddress,
  postal_code: postalCode,
  city: city,
  state_province: stateProvince,
  country_id: countryId
});
const updateLocationSchema = z.strictObject({
  street_address: streetAddress,
  postal_code: postalCode,
  city: city,
  state_province: stateProvince,
  country_id: countryId
});

module.exports = { locationIdParam, listLocationsQuery, createLocationSchema, updateLocationSchema };