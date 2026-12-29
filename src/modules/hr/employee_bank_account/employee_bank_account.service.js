// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createEmployeeBankAccountService = (employeeBankAccountRepository) => {
  return {
    async getEmployeeBankAccounts(query) {
      const { rows, count } = await employeeBankAccountRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async getEmployeeBankAccountsByBank(query) {
      const { rows, count } = await employeeBankAccountRepository.findAllByBank(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createEmployeeBankAccount(data) {
      const employeeBankAccount = await employeeBankAccountRepository.findById(data.bank_account_id);
      if (employeeBankAccount) throw new AppError('Data bank account sudah tersedia', 409);
      
      employeeBankAccountRepository.create(data)
    },

    async updateEmployeeBankAccount(employeeBankAccountId, data) {
      const employeeBankAccount = await employeeBankAccountRepository.findById(employeeBankAccountId);
      if (!employeeBankAccount) throw new AppError('Bank account tidak ditemukan', 409);

      await employeeBankAccountRepository.update(employeeBankAccountId, data);
      return { message: 'Update employee berhasil' };
    },

    async deleteEmployeeBankAccount(employeeBankAccountId) {
      const employeeBankAccount = await employeeBankAccountRepository.findById(employeeBankAccountId)
      if (!employeeBankAccount) throw new AppError('Bank account tidak ditemukan', 409);

      await employeeBankAccountRepository.remove(employeeBankAccountId);
      return { message: 'Delete employee berhasil' };
    },

    async getEmployeeBankAccountById(employeeBankAccountId) {
      const employee = await employeeBankAccountRepository.findById(employeeBankAccountId);
      if (!employee) throw new AppError('Employee tidak ditemukan', 404);
      return employee;
    },
  };
};

module.exports = createEmployeeBankAccountService;