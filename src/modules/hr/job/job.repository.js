// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Job, Employee } = require('../../../database/models');

const JobRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    const where = {};
    if (search) where.job_title = { [Op.iLike]: `%${search}%` };

    return Job.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
      subQuery: false
    });
  },

  findById: (jobId) => Job.findOne({
    where: {
      job_id: jobId
    }
  }, { raw: true }),

  findByName: (jobTitle) => Job.findOne({
    where: {
      job_title: jobTitle
    }
  }, { raw: true }),

  async create(data) {
    const job = await Job.create(data);
    return job.get({ plain: true });
  },

  async update(jobId, data) {
    await Job.update(data, { where: { job_id: jobId } });
  },

  async remove(jobId) {
    await Job.destroy({ where: { job_id: jobId } });
  },

  findByIdWithEmployees: (jobId) =>
    Job.findOne({
      job_id: jobId
    }, {
      include: [
        { model: Employee, as: 'employees', attributes: ['employee_id', 'first_name', 'last_name'] }
      ],// join one2many
      order: [
        [{ model: Employee, as: 'employees' }, 'first_name', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = JobRepository;