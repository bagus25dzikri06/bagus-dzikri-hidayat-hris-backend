const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('UserAvatar', {
    avatar_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'employees',
        key: 'user_id'
      }
    },
    storage_key: {
      type: DataTypes.STRING(500),
      allowNull: false,
      unique: "uq_avatar_storage"
    },
    file_url: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    mime_type: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    file_size: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  }, {
    sequelize,
    tableName: 'user_avatars',
    schema: 'account',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        name: "idx_avatar_user",
        fields: [
          { name: "user_id" },
          { name: "created_at", order: "DESC" },
        ]
      },
      {
        name: "pk_user_avatars",
        unique: true,
        fields: [
          { name: "avatar_id" },
        ]
      },
      {
        name: "uq_avatar_one_active",
        unique: true,
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "uq_avatar_storage",
        unique: true,
        fields: [
          { name: "storage_key" },
        ]
      },
    ]
  });
};
