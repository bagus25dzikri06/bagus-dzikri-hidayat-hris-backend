// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Employee, EmployeeBankAccount } = require('../../../database/models');

const EmployeeBankAccountRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { employee_id: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { bank_name: { [Op.iLike]: `%${search}%` } },
          { bank_code: { [Op.iLike]: `%${search}%` } },
          { account_holder_name: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return EmployeeBankAccount.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findAllByBank({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.bank_code = { [Op.iLike]: `%${search}%` };

    return EmployeeBankAccount.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (employeeBankAccountId) => EmployeeBankAccount.findOne({
    where: {
      bank_account_id: employeeBankAccountId
    }
  }, { raw: true }),

  findByAccountHolderName: (employeeAccountHolderName) => EmployeeBankAccount.findOne({
    where: {
      account_holder_name: employeeAccountHolderName
    }
  }, { raw: true }),

  findByBankCode: (employeeBankCode) => EmployeeBankAccount.findOne({
    where: {
      bank_code: employeeBankCode
    }
  }, { raw: true }),

  async create(data) {
    const employee_bank_account = await EmployeeBankAccount.create(data)
    return employee_bank_account.get({ plain: true });
  },

  async update(employeeBankAccountId, data) {
    await EmployeeBankAccount.update(data, { where: { bank_account_id: employeeBankAccountId } });
  },

  async remove(employeeBankAccountId) {
    await EmployeeBankAccount.destroy({ where: { bank_account_id: employeeBankAccountId } });
  },

  findByIdWithEmployee: (employeeBankAccountId) =>
    EmployeeBankAccount.findOne({
      bank_account_id: employeeBankAccountId
    }, {
      include: [
        { model: Employee, as: 'employees', attributes: ['employee_id', 'first_name', 'last_name'] }
      ],// join one2many
      order: [
        [{ model: Employee, as: 'employees' }, 'employee_id', 'ASC'],
        [{ model: Employee, as: 'employees' }, 'first_name', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = EmployeeBankAccountRepository;