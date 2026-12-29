// src/modules/region/region.validator.js 
const { z } = require('zod');

const employeeFirstName = z
  .string({ error: (iss) => (iss.input === undefined ? 'first_name wajib diisi' : 'first_name harus berupa teks') })
  .trim()
  .min(1, 'first_name tidak boleh kosong')
  .max(20, 'first_name maksimal 20 karakter');

const employeeLastName = z
  .string({ error: (iss) => (iss.input === undefined ? 'last_name wajib diisi' : 'last_name harus berupa teks') })
  .trim()
  .min(1, 'last_name tidak boleh kosong')
  .max(25, 'last_name maksimal 25 karakter');

const employeeEmail = z
  .string({ error: (iss) => (iss.input === undefined ? 'email wajib diisi' : 'email harus berupa teks') })
  .trim()
  .min(1, 'email tidak boleh kosong')
  .max(100, 'email maksimal 100 karakter');

const employeePhoneNumber = z
  .string({ error: (iss) => (iss.input === undefined ? 'phone_number wajib diisi' : 'phone_number harus berupa teks') })
  .trim()
  .min(1, 'phone_number tidak boleh kosong')
  .max(20, 'phone_number maksimal 20 karakter');

const employmentStatus = z.string().min(1).max(20, 'employment_status maksimal 20 karakter').default('ACTIVE');

const employmentType = z.string().min(1).max(20, 'employment_type maksimal 20 karakter').default('PERMANENT');

const employeeIdParam = z.object({
  id: z.coerce.number().int()
});

const listEmployeeQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['employee_id', 'first_name']).default('employee_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createEmployeeSchema = z.strictObject({ 
  employee_id: z.coerce.number().int().min(1),
  first_name: employeeFirstName,
  last_name: employeeLastName,
  email: employeeEmail,
  phone_number: employeePhoneNumber,
  hire_date: z.coerce.date(),
  job_id: z.coerce.number().int().positive().nullable(),
  salary: z.coerce.number().multipleOf(0.01),
  manager_id: z.coerce.number().int().positive().nullable(),
  department_id: z.coerce.number().int().positive().nullable(),
  employment_status: employmentStatus,
  employment_type: employmentType,
  termination_date: z.coerce.date()
});
const updateEmployeeSchema = z.strictObject({
  employee_id: z.coerce.number().int().min(1),
  first_name: employeeFirstName,
  last_name: employeeLastName,
  email: employeeEmail,
  phone_number: employeePhoneNumber,
  hire_date: z.coerce.date(),
  job_id: z.coerce.number().int().positive().nullable(),
  salary: z.coerce.number().multipleOf(0.01),
  manager_id: z.coerce.number().int().positive().nullable(),
  department_id: z.coerce.number().int().positive().nullable(),
  employment_status: employmentStatus,
  employment_type: employmentType,
  termination_date: z.coerce.date()
});

module.exports = { employeeIdParam, listEmployeeQuery, createEmployeeSchema, updateEmployeeSchema };