const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const STATUSES = ['в работе', 'упакован'];

const Recipient = sequelize.define('Recipient', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  wish: { type: DataTypes.STRING, allowNull: false, defaultValue: '' }
}, { tableName: 'recipients', timestamps: false });

const Gift = sequelize.define('Gift', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false, defaultValue: '' },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'в работе' },
  recipientId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'gifts', timestamps: false });

// Удаление получателя удаляет и все его подарки
Recipient.hasMany(Gift, { foreignKey: 'recipientId', onDelete: 'CASCADE' });
Gift.belongsTo(Recipient, { foreignKey: 'recipientId' });

module.exports = { sequelize, Recipient, Gift, STATUSES };
