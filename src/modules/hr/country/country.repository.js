// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Country, Region, Location } = require('../../../database/models');

const CountryRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { country_id: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { country_name: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return Country.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (countryId) => Country.findOne({
    where: {
      country_id: countryId
    }
  }, { raw: true }),

  findByName: (countryName) => Country.findOne({
    where: {
      country_name: countryName
    }
  }, { raw: true }),

  findRegionById: (regionId) => Region.findOne({
    where: {
      region_id: regionId
    }
  }, { raw: true }),

  async create(data) {
    const country = await Country.create(data);
    return country.get({ plain: true });
  },

  async update(countryId, data) {
    await Country.update(data, { where: { country_id: countryId } });
  },

  async remove(countryId) {
    await Country.destroy({ where: { country_id: countryId } });
  },

  countCountries: (countryId) => Location.count({ where: { country_id: countryId } }),

  findByIdWithRegions: (countryId) =>
    Country.findOne({
      country_id: countryId
    }, {
      include: [{ model: Region, as: 'regions', attributes: ['region_id', 'region_name'] }],// join one2many
      order: [[{ model: Region, as: 'regions' }, 'region_name', 'ASC']], //order by apa?
    }),
};

module.exports = CountryRepository;