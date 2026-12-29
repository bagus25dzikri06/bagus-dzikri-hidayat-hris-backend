// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createLocationController = (locationService) => ({
  getAllByCity: asyncHandler(async (req, res) => {
    const { data, pagination } = await locationService.getLocationsByCity(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getAllByAddress: asyncHandler(async (req, res) => {
    const { data, pagination } = await locationService.getLocationsByAddress(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getAllByStateProvince: asyncHandler(async (req, res) => {
    const { data, pagination } = await locationService.getLocationsByStateProvince(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await locationService.getLocationById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await locationService.createLocation(req.validated.body);
    response.success(res, data, 'Location berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await locationService.updateLocation(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Location berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await locationService.deleteLocation(req.validated.params.id);
    response.success(res, null, 'Location berhasil dihapus');
  }),
});

module.exports = createLocationController;