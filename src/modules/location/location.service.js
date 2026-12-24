// src/modules/region/region.service.js
const AppError = require('../../shared/utils/AppError');

// Factory + Dependency Injection
const createCountryService = (locationRepository) => {

  const findOrFail = async (locationId) => {
    const location = await locationRepository.findById(locationId);
    if (!location) throw new AppError('Location tidak ditemukan', 404);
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

    async updateLocation(locationId, data) {
      findOrFail(data.location_id)

      await locationRepository.update(locationId, data);
      return { message: 'Update location berhasil' };
    },

    async deleteLocation(locationId) {
      const used = await locationRepository.countLocations(locationId);
      if (used) throw new AppError(`Masih ada ${used} department yang berlokasi di sini`, 409);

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