// src/database/models/index.js
// Buat satu main entry untuk model
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');

const load = (path) => require(path)(sequelize, DataTypes);

// AUTH (schema: account)
const User = load('./account/user');
const Role = load('./account/role');
const Permission = load('./account/permission');
const UserRole = load('./account/user_role');
const RolePermission = load('./account/role_permission');
const UserToken = load('./account/user_token');
const OtpCode = load('./account/otp_code');
const AuditLog = load('./account/audit_log');
const OauthProvider = load('./account/oauth_provider');
const UserOauthAccount = load('./account/user_oauth_account');
const OauthState = load('./account/oauth_state');

// HR (schema: hr)
const Region = load('./hr/region');
const Country = load('./hr/country');
const Location = load('./hr/location');
const Department = load('./hr/department');
const Job = load('./hr/job');
const Employee = load('./hr/employee');
const Dependent = load('./hr/dependent');
const EmployeeBankAccount = load('./hr/employee_bank_account');

// FIN (schema: fin)
const BusinessTrip = load('./fin/business_trip');
const Attendance = load('./fin/attendance');
const Overtime = load('./fin/overtime');
const PayrollRun = load('./fin/payroll_run');
const PayrollTransferBatch = load('./fin/payroll_transfer_batch');
const PayrollHistory = load('./fin/payroll_history');

// SAGA (schema: saga)
const SagaInstance = load('./saga/saga_instance')

// RELASI AUTH
User.belongsToMany(Role, { through: UserRole, foreignKey: 'userId', otherKey: 'roleId', as: 'roles' });
Role.belongsToMany(User, { through: UserRole, foreignKey: 'roleId', otherKey: 'userId', as: 'users' });

Role.belongsToMany(Permission, { through: RolePermission, foreignKey: 'roleId', otherKey: 'permissionId', as: 'permissions' });
Permission.belongsToMany(Role, { through: RolePermission, foreignKey: 'permissionId', otherKey: 'roleId', as: 'roles' });

User.hasMany(UserToken, { foreignKey: 'userId', as: 'tokens' });
UserToken.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(OtpCode, { foreignKey: 'userId', as: 'otpCodes' });
OtpCode.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(AuditLog, { foreignKey: 'userId', as: 'auditLogs' });
AuditLog.belongsTo(User, { foreignKey: 'userId' });

// RELASI HR
Region.hasMany(Country, { as: 'countries', foreignKey: 'region_id' });
Country.belongsTo(Region, { as: 'region', foreignKey: 'region_id' });

Country.hasMany(Location, { as: 'locations', foreignKey: 'country_id' });
Location.belongsTo(Country, { as: 'country', foreignKey: 'country_id' });

Location.hasMany(Department, { as: 'departments', foreignKey: 'location_id' });
Department.belongsTo(Location, { as: 'location', foreignKey: 'location_id' });

Department.hasMany(Employee, { as: 'employees', foreignKey: 'department_id' });
Employee.belongsTo(Department, { as: 'department', foreignKey: 'department_id' });
Department.hasMany(PayrollRun, { as: 'payroll_runs', foreignKey: 'department_id', sourceKey: 'department_id' });
PayrollRun.belongsTo(Department, { as: 'department', foreignKey: 'department_id' });

Job.hasMany(Employee, { as: 'employees', foreignKey: 'job_id' });
Employee.belongsTo(Job, { as: 'job', foreignKey: 'job_id' });

Employee.hasMany(Employee, { as: 'employees', foreignKey: 'manager_id' });
Employee.belongsTo(Employee, { as: 'manager', foreignKey: 'manager_id' });

Employee.hasMany(Dependent, { as: 'dependents', foreignKey: 'employee_id' });
Dependent.belongsTo(Employee, { as: 'employee', foreignKey: 'employee_id' });

Employee.hasMany(EmployeeBankAccount, { as: 'employee_bank_accounts', foreignKey: 'employee_id' });
EmployeeBankAccount.belongsTo(Employee, { as: 'employee', foreignKey: 'employee_id' });

// RELASI FIN
Employee.hasMany(BusinessTrip, { as: 'business_trips', foreignKey: 'employee_id' });
BusinessTrip.belongsTo(Employee, { as: 'employee', foreignKey: 'employee_id' });

Employee.hasMany(Attendance, { as: 'attendances', foreignKey: 'employee_id' });
Attendance.belongsTo(Employee, { as: 'employee', foreignKey: 'employee_id' });

Employee.hasMany(Overtime, { as: 'overtime', foreignKey: 'employee_id' });
Overtime.belongsTo(Employee, { as: 'employee', foreignKey: 'employee_id' });

PayrollRun.hasMany(SagaInstance, { as: 'saga_instances', foreignKey: 'saga_id' });
SagaInstance.belongsTo(PayrollRun, { as: 'payroll_run', foreignKey: 'saga_id' });
PayrollTransferBatch.hasMany(SagaInstance, { as: 'saga_instances', foreignKey: 'saga_id' });
SagaInstance.belongsTo(PayrollTransferBatch, { as: 'payroll_transfer_batches', foreignKey: 'saga_id' });
PayrollTransferBatch.hasMany(PayrollRun, { as: 'payroll_run', foreignKey: 'run_id' });
PayrollRun.belongsTo(PayrollTransferBatch, { as: 'payroll_transfer_batches', foreignKey: 'run_id' });
PayrollHistory.hasMany(Employee, { as: 'employees', foreignKey: 'employee_id' });
Employee.belongsTo(PayrollHistory, { as: 'payroll_histories', foreignKey: 'employee_id', sourceKey: 'employee_id' });
PayrollHistory.hasMany(PayrollRun, { as: 'payroll_run', foreignKey: 'run_id' });
PayrollRun.belongsTo(PayrollHistory, { as: 'payroll_run', foreignKey: 'run_id', sourceKey: 'run_id' });

module.exports = {
  sequelize,
  // auth
  User, Role, Permission, UserRole, RolePermission, UserToken, OtpCode, AuditLog,
  OauthProvider, UserOauthAccount, OauthState,
  // hr
  Region, Country, Location, Department, Job, Employee, Dependent, EmployeeBankAccount,
  // fin
  BusinessTrip, Attendance, Overtime, PayrollRun, PayrollTransferBatch,
  // saga
  SagaInstance
};