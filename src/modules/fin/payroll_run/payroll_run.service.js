// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createPayrollRunService = (payrollRunRepository) => {
  return {
    async getPayrollRuns(query) {
      const department = await payrollRunRepository.findAllDepartments();
      const { rows, count } = await payrollRunRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows.map((row) => ({
            run_id: row.run_id,
            run_code: row.run_code,
            period_month: row.period_month,
            period_year: row.period_year,
            description: row.description,
            department_id: row.department_id === null ? department : row.department_id,
            run_type: row.run_type,
            status: row.status,
            total_employees: row.total_employees,
            total_gross: row.total_gross,
            total_deduction: row.total_deduction,
            total_net: row.total_net,
            total_paid: row.total_paid,
            saga_id: row.saga_id,
            started_at: row.started_at,
            completed_at: row.completed_at,
            approved_at: row.approved_at,
            paid_at: row.paid_at,
            generated_by: row.generated_by,
            approved_by: row.approved_by,
            cancelled_by: row.cancelled_by,
            cancel_reason: row.cancel_reason,
            notes: row.notes,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt
        })),
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createPayrollRun(data) {
      const payrollRunStatus = ['DRAFT', 'PROCESSING', 'REVIEW', 'APPROVED', 'PAID', 'PAID_WITH_EXCEPTION', 'CANCELLED'],
      payrollRunType = ['REGULAR', 'THR', 'BONUS', 'CORRECTION']
      const [run, runCode, monthAndYear, runType, department] = await Promise.all([
        payrollRunRepository.findById(data.run_id),
        payrollRunRepository.findByRunCode(data.run_code),
        payrollRunRepository.findByPeriodMonthAndYear(data.period_month, data.period_year),
        payrollRunRepository.findById(data.run_id),
        payrollRunRepository.findByDepartmentId(data.department_id)
      ]);
      if (run) throw new AppError('Data payroll run sudah tersedia', 409);
      if (runCode && monthAndYear && runType && department) throw new AppError('Data periode payroll run sudah tersedia', 409);

      if (data.period_month < 1 || data.period_month > 12) {
        throw new AppError('Bulan pembayaran tidak valid', 409)
      }

      if (payrollRunType.includes(data.run_type) === false) {
        throw new AppError('Jenis pembayaran tidak terdaftar', 409)
      }
      if (payrollRunStatus.includes(data.status) === false) {
        throw new AppError('Jenis pembayaran tidak terdaftar', 409)
      }
      
      payrollRunRepository.create(data)
    },

    async updatePayrollRun(payrollRunId, data) {
      const [run, department] = await Promise.all([
        payrollRunRepository.findById(payrollRunId),
        payrollRunRepository.findByDepartmentId(data.department_id)
      ]);
      if (!run || !department) throw new AppError('Data payroll run dan department tidak ditemukan', 409);

      await payrollRunRepository.update(payrollRunId, data);
      return { message: 'Update payroll run berhasil' };
    },

    async deletePayrollRun(payrollRunId) {
      const used = await payrollRunRepository.findById(payrollRunId)
      if (!used) throw new AppError('Payroll run tidak ditemukan', 409);

      await payrollRunRepository.remove(payrollRunId);
      return { message: 'Delete payroll run berhasil' };
    },

    async getPayrollRunById(payrollRunId) {
      const [payrollRun, department] = await Promise.all([
        payrollRunRepository.findById(payrollRunId),
        payrollRunRepository.findAllDepartments()
      ]);
      if (!payrollRun) throw new AppError('Payroll run tidak ditemukan', 404);
      if (payrollRun.department_id === null) {
        payrollRun.department_id = department
      }
      return payrollRun;
    },
  };
};

module.exports = createPayrollRunService;