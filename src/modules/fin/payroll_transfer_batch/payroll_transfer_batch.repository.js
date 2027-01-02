// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { PayrollRun, SagaInstance, PayrollTransferBatch } = require('../../../database/models');

const PayrollTransferBatchRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { bank_batch_id: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { source_account_no: { [Op.iLike]: `%${search}%` } },
          { status: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return PayrollTransferBatch.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (transferBatchId) => PayrollTransferBatch.findOne({
    where: {
      transfer_batch_id: transferBatchId
    }
  }, { raw: true }),

  findByExternalRefNo: (externalRefNo) => PayrollRun.findOne({
    where: {
      external_ref_no: externalRefNo
    }
  }, { raw: true }),

  async create(data) {
    const transfer_batch = await PayrollTransferBatch.create(data)
    return transfer_batch.get({ plain: true });
  },

  async update(transferBatchId, data) {
    await PayrollTransferBatch.update(data, { where: { transfer_batch_id: transferBatchId } });
  },

  async remove(transferBatchId) {
    await PayrollTransferBatch.destroy({ where: { transfer_batch_id: transferBatchId } });
  },
  
  findByPayrollTransferBatchIdWithPayrollRunAndSagaInstance: (transferBatchId) =>
    PayrollTransferBatch.findOne({
      transfer_batch_id: transferBatchId
    }, {
      include: [
        { model: PayrollRun, as: 'payroll_run', attributes: ['run_id', 'run_code', 'period_month', 'period_year', 'department_id', 'description'] },
        { model: SagaInstance, as: 'saga_instance', attributes: ['saga_id', 'domain_context'] }
      ],// join one2many
      order: [
        [{ model: PayrollRun, as: 'payroll_run' }, 'run_id', 'ASC'],
        [{ model: SagaInstance, as: 'saga_instance' }, 'saga_id', 'ASC']
      ], //order by apa?
    }),
};

module.exports = PayrollTransferBatchRepository;