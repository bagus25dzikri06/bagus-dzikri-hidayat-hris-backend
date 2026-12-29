// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Employee, Overtime } = require('../../../database/models');

const OvertimeRepository = {
  
  findAll({ page, limit, search, sortBy, order }) {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { employee_id: { [Op.iLike]: `%${search}%` } }, // use Op.like for MySQL
          { attendance_date: { [Op.iLike]: `%${search}%` } }
        ]
      }
    };

    return Overtime.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (attendanceId) => Overtime.findOne({
    where: {
      attendance_id: attendanceId
    }
  }, { raw: true }),

  findByEmployeeId: (employeeId) => Employee.findOne({
    where: {
      employee_id: employeeId
    }
  }, { raw: true }),

  async create(data) {
    const attendance = await Overtime.create(data)
    return attendance.get({ plain: true });
  },

  async update(attendanceId, data) {
    await Overtime.update(data, { where: { attendance_id: attendanceId } });
  },

  async remove(attendanceId) {
    await Overtime.destroy({ where: { attendance_id: attendanceId } });
  },

  findByEmployeeIdWithOvertime: (employeeId) =>
    Employee.findOne({
      employee_id: employeeId
    }, {
      include: [
        { model: Overtime, as: 'overtimes', attributes: ['overtime_id', 'employee_id', 'overtime_date'] }
      ],// join one2many
      order: [
        [{ model: Overtime, as: 'overtimes' }, 'overtime_id', 'ASC'],
        [{ model: Overtime, as: 'overtimes' }, 'overtime_date', 'DESC'],
        [{ model: Overtime, as: 'overtimes' }, 'employee_id', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = OvertimeRepository;