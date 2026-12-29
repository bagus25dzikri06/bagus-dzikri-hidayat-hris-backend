// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createJobService = (jobRepository) => {
  return {
    async getJobs(query) {
      const { rows, count } = await jobRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createJob(data) {
      const job = await jobRepository.findById(data.job_id);
      if (job) throw new AppError('Job sudah tersedia', 409);
      
      jobRepository.create(data)
    },

    async updateJob(jobId, data) {
      const job = await jobRepository.findById(jobId);
      if (!job) throw new AppError('Job tidak ditemukan', 409);

      await jobRepository.update(jobId, data);
      return { message: 'Update job berhasil' };
    },

    async deleteJob(jobId) {
      const job = await jobRepository.findById(jobId);
      if (!job) throw new AppError('Job tidak ditemukan', 409);

      await jobRepository.remove(jobId);
      return { message: 'Delete job berhasil' };
    },

    async getJobById(jobId) {
      const job = await jobRepository.findById(jobId);
      if (!job) throw new AppError('Job tidak ditemukan', 404);
      return job;
    },
  };
};

module.exports = createJobService;