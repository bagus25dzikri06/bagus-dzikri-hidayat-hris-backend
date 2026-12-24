// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Location, Country } = require('../../database/models');

const LocationRepository = {
  
  findAllByCities({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.city = { [Op.iLike]: `%${search}%` };

    return Location.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findAllByAddresses({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.street_address = { [Op.iLike]: `%${search}%` };

    return Location.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findAllByStateProvinces({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.state_province = { [Op.iLike]: `%${search}%` };

    return Location.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (locationId) => Location.findOne({
    where: {
      location_id: locationId
    }
  }, { raw: true }),

  findByName: (locationName) => Location.findOne({
    where: {
      location_name: locationName
    }
  }, { raw: true }),

  async create(data) {
    const location = await Location.create(data);
    return location.get({ plain: true });
  },

  async update(locationId, data) {
    await Location.update(data, { where: { location_id: locationId } });
  },

  async remove(locationId) {
    await Location.destroy({ where: { location_id: locationId } });
  },

  countLocations: (locationId) => Department.count({ where: { location_id: locationId } }),

  findByIdWithCountries: (locationId) =>
    Location.findOne({
      location_id: locationId
    }, {
      include: [{ model: Country, as: 'countries', attributes: ['country_id', 'country_name'] }],// join one2many
      order: [[{ model: Country, as: 'countries' }, 'country_name', 'ASC']], //order by apa?
    }),
};

module.exports = LocationRepository;