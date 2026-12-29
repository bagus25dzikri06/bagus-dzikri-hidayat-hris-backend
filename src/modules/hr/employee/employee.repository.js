// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Department, Employee, EmployeeBankAccount, Job, Dependent, BusinessTrip, Attendance, Overtime } = require('../../../database/models');

const EmployeeRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { email: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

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

  findByEmail: (email) => Employee.findOne({
    where: {
      email: email
    }
  }, { raw: true }),

  findByJobId: (jobId) => Job.findOne({
    where: {
      job_id: jobId
    }
  }, { raw: true }),

  findByDepartmentId: (departmentId) => Department.findOne({
    where: {
      department_id: departmentId
    }
  }, { raw: true }),

  async create(data) {
    const employee = await Employee.create(data)
    return employee.get({ plain: true });
  },

  async update(employeeId, data) {
    await Employee.update(data, { where: { employee_id: employeeId } });
  },

  async remove(employeeId) {
    await Employee.destroy({ where: { employee_id: employeeId } });
  },

  countEmployees: (managerId) => Employee.count({ where: { manager_id: managerId } }),

  countAttendances: (employeeId) => Attendance.count({ where: { employee_id: employeeId } }),

  countOvertimes: (employeeId) => Overtime.count({ where: { employee_id: employeeId } }),

  countBankAccounts: (employeeId) => EmployeeBankAccount.count({ where: { employee_id: employeeId } }),

  totalRelatedDependentWithEmployees: (employeeId) => Dependent.count({ where: { employee_id: employeeId } }),

  totalRelatedBusinessTripWithEmployees: (employeeId) => BusinessTrip.count({ where: { employee_id: employeeId } }),
  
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