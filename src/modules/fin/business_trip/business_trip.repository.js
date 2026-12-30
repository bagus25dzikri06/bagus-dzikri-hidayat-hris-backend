// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Employee, BusinessTrip } = require('../../../database/models');

const BusinessTripRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { employee_id: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { destination: { [Op.iLike]: `%${search}%` } },
          { start_date: { [Op.iLike]: `%${search}%` } },
          { purpose: { [Op.iLike]: `%${search}%` } },
          { status: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return BusinessTrip.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (businessTripId) => BusinessTrip.findOne({
    where: {
      trip_id: businessTripId
    }
  }, { raw: true }),

  findByEmployeeId: (employeeId) => Employee.findOne({
    where: {
      employee_id: employeeId
    }
  }, { raw: true }),

  async create(data) {
    const business_trip = await BusinessTrip.create(data)
    return business_trip.get({ plain: true });
  },

  async update(businessTripId, data) {
    await BusinessTrip.update(data, { where: { trip_id: businessTripId } });
  },

  async remove(businessTripId) {
    await BusinessTrip.destroy({ where: { trip_id: businessTripId } });
  },

  findByEmployeeIdWithBusinessTrip: (employeeId) =>
    Employee.findOne({
      employee_id: employeeId
    }, {
      include: [
        { model: BusinessTrip, as: 'business_trips', attributes: ['trip_id', 'employee_id', 'start_date', 'end_date', 'status'] }
      ],// join one2many
      order: [
        [{ model: BusinessTrip, as: 'business_trips' }, 'employee_id', 'ASC'],
        [{ model: BusinessTrip, as: 'business_trips' }, 'start_date', 'DESC'],
        [{ model: BusinessTrip, as: 'business_trips' }, 'destination', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = BusinessTripRepository;