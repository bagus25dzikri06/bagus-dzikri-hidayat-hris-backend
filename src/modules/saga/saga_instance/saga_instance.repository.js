// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { PayrollRun, SagaInstance } = require('../../../database/models');

const SagaInstanceRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { domain_context: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { reference_id: { [Op.iLike]: `%${search}%` } },
          { status: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return SagaInstance.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (sagaId) => SagaInstance.findOne({
    where: {
      saga_id: sagaId
    }
  }, { raw: true }),

  async create(data) {
    const saga = await SagaInstance.create(data)
    return saga.get({ plain: true });
  },

  async update(sagaId, data) {
    await SagaInstance.update(data, { where: { saga_id: sagaId } });
  },

  async remove(sagaId) {
    await SagaInstance.destroy({ where: { saga_id: sagaId } });
  },

  findByPayrollIdWithSagaInstance: (runId) =>
    PayrollRun.findOne({
      run_id: runId
    }, {
      include: [
        { model: SagaInstance, as: 'saga_instances', attributes: ['domain_context', 'reference_id', 'status'] }
      ],// join one2many
      order: [
        [{ model: SagaInstance, as: 'saga_instances' }, 'domain_context', 'ASC'],
        [{ model: SagaInstance, as: 'saga_instances' }, 'reference_id', 'ASC'],
        [{ model: SagaInstance, as: 'saga_instances' }, 'status', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = SagaInstanceRepository;