var DataTypes = require("sequelize").DataTypes;
var _Country = require("./country");
var _Department = require("./department");
var _Dependent = require("./dependent");
var _EmployeeBankAccount = require("./employee_bank_account");
var _EmployeePhoto = require("./employee_photo");
var _Employee = require("./employee");
var _Job = require("./job");
var _Location = require("./location");
var _Region = require("./region");

function initModels(sequelize) {
  var Country = _Country(sequelize, DataTypes);
  var Department = _Department(sequelize, DataTypes);
  var Dependent = _Dependent(sequelize, DataTypes);
  var EmployeeBankAccount = _EmployeeBankAccount(sequelize, DataTypes);
  var EmployeePhoto = _EmployeePhoto(sequelize, DataTypes);
  var Employee = _Employee(sequelize, DataTypes);
  var Job = _Job(sequelize, DataTypes);
  var Location = _Location(sequelize, DataTypes);
  var Region = _Region(sequelize, DataTypes);

  Location.belongsTo(Country, { as: "country", foreignKey: "country_id"});
  Country.hasMany(Location, { as: "locations", foreignKey: "country_id"});
  Employee.belongsTo(Department, { as: "department", foreignKey: "department_id"});
  Department.hasMany(Employee, { as: "employees", foreignKey: "department_id"});
  Dependent.belongsTo(Employee, { as: "employee", foreignKey: "employee_id"});
  Employee.hasMany(Dependent, { as: "dependents", foreignKey: "employee_id"});
  EmployeeBankAccount.belongsTo(Employee, { as: "employee", foreignKey: "employee_id"});
  Employee.hasMany(EmployeeBankAccount, { as: "employee_bank_accounts", foreignKey: "employee_id"});
  EmployeePhoto.belongsTo(Employee, { as: "employee", foreignKey: "employee_id"});
  Employee.hasMany(EmployeePhoto, { as: "employee_photos", foreignKey: "employee_id"});
  Employee.belongsTo(Employee, { as: "manager", foreignKey: "manager_id"});
  Employee.hasMany(Employee, { as: "employees", foreignKey: "manager_id"});
  Employee.belongsTo(Job, { as: "job", foreignKey: "job_id"});
  Job.hasMany(Employee, { as: "employees", foreignKey: "job_id"});
  Department.belongsTo(Location, { as: "location", foreignKey: "location_id"});
  Location.hasMany(Department, { as: "departments", foreignKey: "location_id"});
  Country.belongsTo(Region, { as: "region", foreignKey: "region_id"});
  Region.hasMany(Country, { as: "countries", foreignKey: "region_id"});
  EmployeePhoto.belongsTo(User, { as: "uploaded_by_user", foreignKey: "uploaded_by"});
  User.hasMany(EmployeePhoto, { as: "employee_photos", foreignKey: "uploaded_by"});
  Employee.belongsTo(User, { as: "user", foreignKey: "user_id"});
  User.hasOne(Employee, { as: "employee", foreignKey: "user_id"});

  return {
    Country,
    Department,
    Dependent,
    EmployeeBankAccount,
    EmployeePhoto,
    Employee,
    Job,
    Location,
    Region,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
