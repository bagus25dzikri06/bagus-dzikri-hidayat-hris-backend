// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Department, Employee } = require('../../database/models');

const DepartmentRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    return Employee.findAndCountAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${search}%` } },
          { last_name: { [Op.iLike]: `%${search}%` } }
        ]
      },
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
    const department = await Employee.create(data);
    return department.get({ plain: true });
  },

  async update(employeeId, data) {
    await Employee.update(data, { where: { employee_id: employeeId } });
  },

  async remove(employeeId) {
    await Employee.destroy({ where: { employee_id: employeeId } });
  },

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

module.exports = DepartmentRepository;