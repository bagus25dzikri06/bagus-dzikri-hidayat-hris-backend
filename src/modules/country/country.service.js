// src/modules/region/region.service.js
const AppError = require('../../shared/utils/AppError');

// Factory + Dependency Injection
const createCountryService = (countryRepository) => {

  const findOrFail = async (countryId) => {
    const country = await countryRepository.findById(countryId);
    if (!country) throw new AppError('Country tidak ditemukan', 404);
    return country;
  };

  return {
    async getCountries(query) {
      const { rows, count } = await countryRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    createCountry: (data) => countryRepository.create(data),

    async updateCountry(countryId, data) {
      findOrFail(data.country_id)

      await countryRepository.update(countryId, data);
      return { message: 'Update country berhasil' };
    },

    async deleteCountry(countryId) {
      const used = await countryRepository.countCountries(countryId);
      if (used) throw new AppError(`Country ini masih memiliki ${used} location`, 409);

      await countryRepository.remove(countryId);
      return { message: 'Delete country berhasil' };
    },

    async getCountryById(countryId) {
      const country = await countryRepository.findById(countryId);
      if (!country) throw new AppError('Country tidak ditemukan', 404);
      return country;
    },
  };
};

module.exports = createCountryService;