// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createCountryController = (countryService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await countryService.getCountries(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await countryService.getCountryById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await countryService.createCountry(req.validated.body);
    response.success(res, data, 'Country berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await countryService.updateCountry(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Country berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await countryService.deleteCountry(req.validated.params.id);
    response.success(res, null, 'Country berhasil dihapus');
  }),
});

module.exports = createCountryController;