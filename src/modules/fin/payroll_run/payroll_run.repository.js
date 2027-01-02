// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { PayrollRun, Department, SagaInstance } = require('../../../database/models');

const PayrollRunRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { run_code: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { period_month: { [Op.iLike]: `%${search}%` } },
          { period_year: { [Op.iLike]: `%${search}%` } },
          { department_id: { [Op.iLike]: `%${search}%` } },
          { run_type: { [Op.iLike]: `%${search}%` } },
          { status: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return PayrollRun.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findAllDepartments() {
    return Department.findAll({
      raw: true
    });
  },

  findById: (runId) => PayrollRun.findOne({
    where: {
      run_id: runId
    }
  }, { raw: true }),

  findByRunCode: (runCode) => PayrollRun.findOne({
    where: {
      run_code: runCode
    }
  }, { raw: true }),

  findByPeriodMonthAndYear: (periodMonth, periodYear) => PayrollRun.findOne({
    where: {
      period_month: periodMonth,
      period_year: periodYear
    }
  }, { raw: true }),

  findByRunType: (runType) => PayrollRun.findOne({
    where: {
      run_type: runType
    }
  }, { raw: true }),

  findByDepartmentId: (departmentId) => Department.findOne({
    where: {
      department_id: departmentId
    }
  }, { raw: true }),

  findBySagaId: (sagaId) => SagaInstance.findOne({
    where: {
      saga_id: sagaId
    }
  }, { raw: true }),

  async create(data) {
    const payroll_run = await PayrollRun.create(data)
    return payroll_run.get({ plain: true });
  },

  async update(runId, data) {
    await PayrollRun.update(data, { where: { run_id: runId } });
  },

  async remove(runId) {
    await PayrollRun.destroy({ where: { run_id: runId } });
  },

  findByDepartmentIdWithPayrollRun: (departmentId) =>
    Department.findOne({
      department_id: departmentId
    }, {
      include: [
        { model: PayrollRun, as: 'payroll_run', attributes: ['run_id', 'run_code', 'period_month', 'period_year', 'description', 'status'] }
      ],// join one2many
      order: [
        [{ model: PayrollRun, as: 'payroll_run' }, 'run_code', 'ASC'],
        [{ model: PayrollRun, as: 'payroll_run' }, 'period_month', 'ASC'],
        [{ model: PayrollRun, as: 'payroll_run' }, 'period_year', 'DESC'],
        [{ model: PayrollRun, as: 'payroll_run' }, 'status', 'ASC']
      ], //order by apa?
    }),
  
  findByPayrollRunIdWithDepartment: (runId) =>
    PayrollRun.findOne({
      run_id: runId
    }, {
      include: [
        { model: Department, as: 'department', attributes: ['department_id', 'department_name'] }
      ],// join one2many
      order: [
        [{ model: Department, as: 'department' }, 'department_id', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = PayrollRunRepository;