// src/modules/region/region.service.js
const AppError = require('../../shared/utils/AppError');

// Factory + Dependency Injection
const createJobService = (jobRepository) => {

  const findOrFail = async (jobId) => {
    const job = await jobRepository.findById(jobId);
    if (!job) throw new AppError('Job tidak ditemukan', 404);
    return job;
  };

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

    createJob: (data) => jobRepository.create(data),

    async updateJob(jobId, data) {
      findOrFail(data.job_id)

      await jobRepository.update(jobId, data);
      return { message: 'Update job berhasil' };
    },

    async deleteJob(jobId) {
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