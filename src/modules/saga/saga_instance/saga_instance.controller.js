// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createSagaInstanceController = (overtimeService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await overtimeService.getSagaInstances(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await overtimeService.getSagaInstanceById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await overtimeService.createSagaInstance(req.validated.body);
    response.success(res, data, 'Saga Instance berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await overtimeService.updateSagaInstance(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Saga Instance berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await overtimeService.deleteSagaInstance(req.validated.params.id);
    response.success(res, null, 'Saga Instance berhasil dihapus');
  }),
});

module.exports = createSagaInstanceController;