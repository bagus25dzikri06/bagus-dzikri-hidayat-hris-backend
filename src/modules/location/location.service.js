// src/modules/region/region.service.js
const AppError = require('../../shared/utils/AppError');

// Factory + Dependency Injection
const createCountryService = (locationRepository) => {

  const findOrFail = async (locationId) => {
    const location = await locationRepository.findById(locationId);
    if (!location) throw new AppError('Country tidak ditemukan', 404);
    return location;
  };

  return {
    async getLocationsByCity(query) {
      const { rows, count } = await locationRepository.findAllByCities(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async getLocationsByAddress(query) {
      const { rows, count } = await locationRepository.findAllByAddresses(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async getLocationsByStateProvince(query) {
      const { rows, count } = await locationRepository.findAllByStateProvinces(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    createLocation: (data) => locationRepository.create(data),

    async updateLocation(countryId, data) {
      findOrFail(data.country_id)

      await locationRepository.update(countryId, data);
      return { message: 'Update country berhasil' };
    },

    async deleteLocation(countryId) {
      const used = await locationRepository.countCountries(countryId);
      if (used) throw new AppError(`Location masih tersedia di ${used} country`, 409);

      await locationRepository.remove(countryId);
      return { message: 'Delete country berhasil' };
    },

    async getLocationById(locationId) {
      const location = await locationRepository.findByIdWithCountries(locationId);
      if (!location) throw new AppError('Country tidak ditemukan', 404);
      return location;
    },
  };
};

module.exports = createCountryService;