// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createRegionService = (regionRepository) => {
  return {
    async getRegions(query) {
      const { rows, count } = await regionRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createRegion(data) {
      const region = await regionRepository.findById(data.region_id);
      if (region) throw new AppError('Region sudah tersedia', 409);
      
      regionRepository.create(data)
    },

    async updateRegion(regionId, data) {
      const region = await regionRepository.findById(regionId);
      if (!region) throw new AppError('Region tidak ditemukan', 409);

      await regionRepository.update(regionId, data);
      return { message: 'Update region berhasil' };
    },

    async deleteRegion(regionId) {
      const [used, region] = await Promise.all([
          regionRepository.countCountries(regionId),
          regionRepository.findById(regionId)
      ])

      if (!region) throw new AppError('Region tidak ditemukan', 409);
      if (used) throw new AppError(`Region masih dipakai oleh ${used} country`, 409);

      await regionRepository.remove(regionId);
      return { message: 'Delete region berhasil' };
    },

    async getRegionById(regionId) {
      const region = await regionRepository.findById(regionId);
      if (!region) throw new AppError('Region tidak ditemukan', 404);
      return region;
    },
  };
};

module.exports = createRegionService;