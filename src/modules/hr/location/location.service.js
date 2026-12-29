// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createCountryService = (locationRepository) => {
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

    async createLocation(data) {
      const [location, country] = await Promise.all([
        locationRepository.findById(data.location_id),
        locationRepository.findCountryById(data.country_id)
      ])
      
      if (location) throw new AppError('Location sudah tersedia', 409);
      if (!country) throw new AppError('Country tidak ditemukan', 409);
      
      locationRepository.create(data)
    },

    async updateLocation(locationId, data) {
      const location = await locationRepository.findById(locationId);
      if (!location) throw new AppError('Location tidak ditemukan', 409);

      await locationRepository.update(locationId, data);
      return { message: 'Update location berhasil' };
    },

    async deleteLocation(locationId) {
      const location = await locationRepository.findById(locationId);
      if (!location) throw new AppError('Location tidak ditemukan', 409);

      await locationRepository.remove(locationId);
      return { message: 'Delete location berhasil' };
    },

    async getLocationById(locationId) {
      const location = await locationRepository.findById(locationId);
      if (!location) throw new AppError('Location tidak ditemukan', 404);
      return location;
    },
  };
};

module.exports = createCountryService;