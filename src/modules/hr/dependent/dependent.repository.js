// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Employee, Dependent } = require('../../../database/models');

const DependentRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { relationship: { [Op.iLike]: `%${search}%` } },
          { employee_id: { [Op.iLike]: `%${search}%` } },
          { account_holder_name: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return Dependent.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (dependentId) => Dependent.findOne({
    where: {
      dependent_id: dependentId
    }
  }, { raw: true }),

  findByEmployeeId: (employeeId) => Employee.findOne({
    where: {
      employee_id: employeeId
    }
  }, { raw: true }),

  async create(data) {
    const dependent = await Dependent.create(data)
    return dependent.get({ plain: true });
  },

  async update(dependentId, data) {
    await Dependent.update(data, { where: { dependent_id: dependentId } });
  },

  async remove(dependentId) {
    await Dependent.destroy({ where: { dependent_id: dependentId } });
  },

  countEmployees: (employeeId) => Dependent.count({ where: { employee_id: employeeId } }),

  findByEmployeeIdWithDependent: (employeeId) =>
    Employee.findOne({
      employee_id: employeeId
    }, {
      include: [
        { model: Dependent, as: 'dependents', attributes: ['dependent_id', 'first_name', 'relationship'] }
      ],// join one2many
      order: [
        [{ model: Dependent, as: 'dependents' }, 'dependent_id', 'ASC'],
        [{ model: Dependent, as: 'dependents' }, 'relationship', 'DESC'],
      ], //order by apa?
    }),
};

module.exports = DependentRepository;