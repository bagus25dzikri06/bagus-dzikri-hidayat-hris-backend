// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createBusinessTripService = (businessTripRepository) => {
  return {
    async getBusinessTrips(query) {
      const { rows, count } = await businessTripRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createBusinessTrip(data) {
      const businessTrip = await businessTripRepository.findById(data.trip_id);
      if (businessTrip) throw new AppError('Data business trip sudah tersedia', 409);

      if (data.end_date < data.start_date) {
        throw new AppError('Rentang perjalanan dinas tidak valid', 409)
      }
      
      businessTripRepository.create(data)
    },

    async updateBusinessTrip(businessTripId, data) {
      const businessTrip = await businessTripRepository.findById(businessTripId);
      if (!businessTrip) throw new AppError('Business trip tidak ditemukan', 409);

      await businessTripRepository.update(businessTripId, data);
      return { message: 'Update business trip berhasil' };
    },

    async deleteBusinessTrip(businessTripId) {
      const used = await businessTripRepository.findById(businessTripId)
      if (!used) throw new AppError('Business trip tidak ditemukan', 409);

      await businessTripRepository.remove(businessTripId);
      return { message: 'Delete business trip berhasil' };
    },

    async getBusinessTripById(businessTripId) {
      const businessTrip = await businessTripRepository.findById(businessTripId);
      if (!businessTrip) throw new AppError('Business Trip tidak ditemukan', 404);
      return businessTrip;
    },
  };
};

module.exports = createBusinessTripService;