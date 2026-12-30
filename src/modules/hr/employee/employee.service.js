// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createEmployeeService = (employeeRepository) => {
  return {
    async getEmployees(query) {
      const { rows, count } = await employeeRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createEmployee(data) {
      const employmentStatus = ['ACTIVE', 'ON_LEAVE', 'SUSPENDED', 'RESIGNED','TERMINATED'],
      employmentType = ['PERMANENT', 'CONTRACT', 'INTERN', 'PROBATION']
 
      const [employee, email, job, manager, department] = await Promise.all([
        employeeRepository.findById(data.employee_id),
        employeeRepository.findByEmail(data.email),
        employeeRepository.findByJobId(data.job_id),
        employeeRepository.findById(data.manager_id),
        employeeRepository.findByDepartmentId(data.department_id)
      ])
      
      if (employee) throw new AppError('Data employee sudah tersedia', 409);
      if (email) throw new AppError('E-mail employee sudah tersedia', 409);
      if (!job) throw new AppError('Job belum tersedia', 409);

      if (data.salary <= 0) {
        throw new AppError('Gaji harus lebih dari 0', 409)
      }
      if (data.manager_id !== null) {
        if (!manager) throw new AppError('Data manager belum tersedia', 409);
      }
   
      if (!department) throw new AppError('Department belum tersedia', 409);
   
      if (employmentStatus.includes(data.employment_status) === false) {
        throw new AppError('Status pekerjaan tidak terdaftar', 409)
      }
      if (employmentType.includes(data.employment_type) === false) {
        throw new AppError('Jenis pekerjaan tidak terdaftar', 409)
      }

      if (data.termination_date === null || (
        data.termination_date <= data.hire_date
      )) {
        throw new AppError('Tanggal pemberhentian tidak valid', 409)
      }
      
      employeeRepository.create(data)
    },

    async updateEmployee(employeeId, data) {
      const employee = await employeeRepository.findById(employeeId);
      if (!employee) throw new AppError('Employee tidak ditemukan', 409);

      await employeeRepository.update(employeeId, data);
      return { message: 'Update employee berhasil' };
    },

    async deleteEmployee(employeeId) {
      const [employee, usedEmployees, usedBankAccounts, relationship, business_trips, attendance, overtime] = await Promise.all([
          employeeRepository.findById(employeeId),
          employeeRepository.countEmployees(employeeId),
          employeeRepository.countBankAccounts(employeeId),
          employeeRepository.totalRelatedDependentWithEmployees(employeeId),
          employeeRepository.totalRelatedBusinessTripWithEmployees(employeeId),
          employeeRepository.countAttendances(employeeId),
          employeeRepository.countOvertimes(employeeId)
      ])
      
      if (!employee) throw new AppError('Employee tidak ditemukan', 409);
      if (usedEmployees || usedBankAccounts || relationship || business_trips || attendance || overtime) {
        throw new AppError(`Employee ini masih menjadi manager bagi sejumlah employee lain maupun memiliki sejumlah rekening bank, dependent, business trip, attendance dan overtime`, 409);
      }

      await employeeRepository.remove(employeeId);
      return { message: 'Delete employee berhasil' };
    },

    async getEmployeeById(employeeId) {
      const employee = await employeeRepository.findById(employeeId);
      if (!employee) throw new AppError('Employee tidak ditemukan', 404);
      return employee;
    },
  };
};

module.exports = createEmployeeService;