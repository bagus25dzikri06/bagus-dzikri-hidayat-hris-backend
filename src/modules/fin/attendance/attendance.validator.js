// src/modules/region/region.validator.js 
const { z } = require('zod');

const status = z
  .string({ error: (iss) => (iss.input === undefined ? 'status wajib diisi' : 'status harus berupa teks') })
  .trim()
  .min(1, 'status tidak boleh kosong')
  .max(20, 'status maksimal 20 karakter');

const notes = z
  .string({ error: (iss) => (iss.input === undefined ? 'notes wajib diisi' : 'notes harus berupa teks') })
  .trim()
  .min(1, 'notes tidak boleh kosong')
  .max(255, 'notes maksimal 255 karakter');

const attendanceIdParam = z.object({
  id: z.coerce.number().int()
});

const listAttendanceQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.enum(['attendance_id', 'employee_id', 'attendance_date']).default('attendance_id'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

const createAttendanceSchema = z.strictObject({ 
  attendance_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  attendance_date: z.coerce.date(),
  check_in: z.iso.date(),
  check_out: z.iso.date(),
  status: status,
  notes: notes
});
const updateAttendanceSchema = z.strictObject({
  attendance_id: z.coerce.number().int().min(1),
  employee_id: z.coerce.number().int().min(1),
  attendance_date: z.coerce.date(),
  check_in: z.iso.date(),
  check_out: z.iso.date(),
  status: status,
  notes: notes
});

module.exports = { attendanceIdParam, listAttendanceQuery, createAttendanceSchema, updateAttendanceSchema };