// Заполнение базы стартовыми данными. Запуск: npm run seed (база очищается!)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { sequelize, Recipient, Gift } = require('../models');
const data = require('./data');

async function seedDatabase() {
  const recipients = await Recipient.bulkCreate(data.recipients);
  const idByName = Object.fromEntries(recipients.map((r) => [r.name, r.id]));
  await Gift.bulkCreate(data.gifts.map(({ recipient, ...g }) => ({ ...g, recipientId: idByName[recipient] })));
}

module.exports = { seedDatabase };

if (require.main === module) {
  sequelize.sync({ force: true })
    .then(seedDatabase)
    .then(() => console.log(`Готово: ${data.recipients.length} получателей, ${data.gifts.length} подарков`))
    .then(() => sequelize.close())
    .catch((e) => { console.error(e); process.exit(1); });
}
