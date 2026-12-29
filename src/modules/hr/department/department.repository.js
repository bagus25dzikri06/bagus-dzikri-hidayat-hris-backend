// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Department, Location } = require('../../../database/models');

const DepartmentRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.department_name = { [Op.iLike]: `%${search}%` };

    return Department.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (departmentId) => Department.findOne({
    where: {
      department_id: departmentId
    }
  }, { raw: true }),

  findByName: (departmentName) => Department.findOne({
    where: {
      department_name: departmentName
    }
  }, { raw: true }),

  findLocationById: (locationId) => Location.findOne({
    where: {
      location_id: locationId
    }
  }, { raw: true }),

  countLocations: (locationId) => Department.count({ where: { location_id: locationId } }),

  async create(data) {
    const department = await Department.create(data);
    return department.get({ plain: true });
  },

  async update(departmentId, data) {
    await Department.update(data, { where: { department_id: departmentId } });
  },

  async remove(departmentId) {
    await Department.destroy({ where: { department_id: departmentId } });
  },

  findByIdWithLocations: (departmentId) =>
    Department.findOne({
      department_id: departmentId
    }, {
      include: [
        { model: Location, as: 'locations', attributes: ['location_id', 'street_address', 'city', 'country_id'] },
        { model: Country, as: 'countries', attributes: ['country_id', 'country_name'] }
      ],// join one2many
      order: [
        [{ model: Location, as: 'locations' }, 'country_id', 'ASC'],
        [{ model: Country, as: 'countries' }, 'country_name', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = DepartmentRepository;