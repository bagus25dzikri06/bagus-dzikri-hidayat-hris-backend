// src/modules/region/region.validator.js 
const { z } = require('zod');

const locationId = z.coerce.number().int().min(1)

const streetAddress = z
  .string({ error: (iss) => (iss.input === undefined ? 'street_address wajib diisi' : 'street_address harus berupa teks') })
  .trim()
  .min(1, 'street_address tidak boleh kosong')
  .max(40, 'street_address maksimal 40 karakter');

const postalCode = z
  .string({ error: (iss) => (iss.input === undefined ? 'postal_code wajib diisi' : 'postal_code harus berupa teks') })
  .trim()
  .min(1, 'postal_code tidak boleh kosong')
  .max(12, 'postal_code maksimal 12 karakter');

const city = z
  .string({ error: (iss) => (iss.input === undefined ? 'city wajib diisi' : 'city harus berupa teks') })
  .trim()
  .min(1, 'city tidak boleh kosong')
  .max(30, 'city maksimal 30 karakter');

const stateProvince = z
  .string({ error: (iss) => (iss.input === undefined ? 'state_province wajib diisi' : 'state_province harus berupa teks') })
  .trim()
  .min(1, 'state_province tidak boleh kosong')
  .max(25, 'state_province maksimal 25 karakter');

const countryId = z
  .string({ error: (iss) => (iss.input === undefined ? 'country_name wajib diisi' : 'country_name harus berupa teks') })
  .trim()
  .min(1, 'country_name tidak boleh kosong')
  .max(2, 'country_name maksimal 2 karakter');

const locationIdParam = z.object({
  id: z.coerce.number().int()
});

const listLocationsQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['location_id', 'street_address', 'city']).default('location_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createLocationSchema = z.strictObject({ 
  location_id: locationId,
  street_address: streetAddress,
  postal_code: postalCode,
  city: city,
  state_province: stateProvince,
  country_id: countryId
});
const updateLocationSchema = z.strictObject({
  location_id: locationId,
  street_address: streetAddress,
  postal_code: postalCode,
  city: city,
  state_province: stateProvince,
  country_id: countryId
});

module.exports = { locationIdParam, listLocationsQuery, createLocationSchema, updateLocationSchema };