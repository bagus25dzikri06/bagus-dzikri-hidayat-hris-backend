// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createJobController = (jobService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await jobService.getJobs(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await jobService.getJobById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await jobService.createJob(req.validated.body);
    response.success(res, data, 'Job berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await jobService.updateJob(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Job berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await jobService.deleteJob(req.validated.params.id);
    response.success(res, null, 'Job berhasil dihapus');
  }),
});

module.exports = createJobController;