// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createCountryService = (countryRepository) => {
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

    async createCountry(data) {
      const [country, region] = await Promise.all([
        countryRepository.findById(data.country_id),
        countryRepository.findRegionById(data.region_id)
      ])

      if (country) throw new AppError('Country sudah tersedia', 409);
      if (!region) throw new AppError('Region tidak ditemukan', 409);
      
      countryRepository.create(data)
    },

    async updateCountry(countryId, data) {
      const country = await countryRepository.findById(countryId);
      if (!country) throw new AppError('Country tidak ditemukan', 409);

      await countryRepository.update(countryId, data);
      return { message: 'Update country berhasil' };
    },

    async deleteCountry(countryId) {
      const [used, country] = await Promise.all([
          countryRepository.countCountries(countryId),
          countryRepository.findById(countryId)
      ])

      if (!country) throw new AppError('Country tidak ditemukan', 409);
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