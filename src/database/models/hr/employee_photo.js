const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('EmployeePhoto', {
    photo_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'employees',
        key: 'employee_id'
      }
    },
    storage_key: {
      type: DataTypes.STRING(500),
      allowNull: false,
      unique: "uq_emp_photo_storage"
    },
    mime_type: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    file_size: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    is_current: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    uploaded_by: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'user_id'
      }
    }
  }, {
    sequelize,
    tableName: 'employee_photos',
    schema: 'hr',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        name: "idx_emp_photo_employee",
        fields: [
          { name: "employee_id" },
          { name: "created_at", order: "DESC" },
        ]
      },
      {
        name: "pk_employee_photos",
        unique: true,
        fields: [
          { name: "photo_id" },
        ]
      },
      {
        name: "uq_emp_photo_current",
        unique: true,
        fields: [
          { name: "employee_id" },
        ]
      },
      {
        name: "uq_emp_photo_storage",
        unique: true,
        fields: [
          { name: "storage_key" },
        ]
      },
    ]
  });
};
