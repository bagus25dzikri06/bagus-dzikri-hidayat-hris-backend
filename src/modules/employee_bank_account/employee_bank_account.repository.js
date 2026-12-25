// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Department, Employee } = require('../../database/models');
const AppError = require('../../shared/utils/AppError');

const EmployeeRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.first_name = { [Op.iLike]: `%${search}%` };

    return Employee.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (employeeId) => Employee.findOne({
    where: {
      employee_id: employeeId
    }
  }, { raw: true }),

  findByName: (employeeName) => Employee.findOne({
    where: {
      employee_name: employeeName
    }
  }, { raw: true }),

  async create(data) {
    const employmentStatus = ['ACTIVE', 'ON_LEAVE', 'SUSPENDED', 'RESIGNED','TERMINATED'],
    employmentType = ['PERMANENT', 'CONTRACT', 'INTERN', 'PROBATION'],
    employee = await Employee.create(data)

    if (employee.salary <= 0) {
      throw new AppError('Gaji harus lebih dari 0', 404)
    }
    if (employmentStatus.includes(employee.employment_status) === false) {
      throw new AppError('Status pekerjaan tidak terdaftar', 404)
    }
    if (employmentType.includes(employee.employment_type) === false) {
      throw new AppError('Jenis pekerjaan tidak terdaftar', 404)
    }
    return employee.get({ plain: true });
  },

  async update(employeeId, data) {
    await Employee.update(data, { where: { employee_id: employeeId } });
  },

  async remove(employeeId) {
    await Employee.destroy({ where: { employee_id: employeeId } });
  },

  countEmployees: (managerId) => Employee.count({ where: { manager_id: managerId } }),

  findByIdWithDepartment: (employeeId) =>
    Employee.findOne({
      employee_id: employeeId
    }, {
      include: [
        { model: Department, as: 'departments', attributes: ['department_id', 'department_name'] },
        { model: Employee, as: 'managers', attributes: ['manager_id'] }
      ],// join one2many
      order: [
        [{ model: Department, as: 'departments' }, 'department_id', 'ASC'],
        [{ model: Employee, as: 'managers' }, 'manager_id', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = EmployeeRepository;