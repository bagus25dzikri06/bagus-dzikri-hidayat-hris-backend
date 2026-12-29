// src/modules/country/country.repository.js
const { Op } = require('sequelize');
const { Employee, Attendance } = require('../../../database/models');

const AttendanceRepository = {
  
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

    return Attendance.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [[sortBy, order.toUpperCase()]],
      raw: true,
    });
  },

  findById: (attendanceId) => Attendance.findOne({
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
    const attendance = await Attendance.create(data)
    return attendance.get({ plain: true });
  },

  async update(attendanceId, data) {
    await Attendance.update(data, { where: { attendance_id: attendanceId } });
  },

  async remove(attendanceId) {
    await Attendance.destroy({ where: { attendance_id: attendanceId } });
  },

  findByEmployeeIdWithAttendance: (employeeId) =>
    Employee.findOne({
      employee_id: employeeId
    }, {
      include: [
        { model: Attendance, as: 'attendances', attributes: ['attendance_id', 'employee_id', 'attendance_date'] }
      ],// join one2many
      order: [
        [{ model: Attendance, as: 'attendances' }, 'attendance_id', 'ASC'],
        [{ model: Attendance, as: 'attendances' }, 'attendance_date', 'DESC'],
        [{ model: Attendance, as: 'attendances' }, 'employee_id', 'ASC'],
      ], //order by apa?
    }),
};

module.exports = AttendanceRepository;