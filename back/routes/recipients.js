const express = require('express');
const { Recipient, Gift } = require('../models');
const { isFilled, text, toId } = require('./util');

const router = express.Router();

function validate(body) {
  const errors = {};
  if (!isFilled(body.name)) errors.name = 'Имя обязательно';
  if (!isFilled(body.city)) errors.city = 'Город обязателен';
  return errors;
}

async function findOr404(req, res) {
  const id = toId(req.params.id);
  const recipient = id && (await Recipient.findByPk(id));
  if (!recipient) res.status(404).json({ error: 'Получатель не найден' });
  return recipient;
}

// GET /recipients — список получателей (по id)
router.get('/', async (req, res) => {
  res.json(await Recipient.findAll({ order: [['id', 'ASC']] }));
});

// GET /recipients/:id — один получатель
router.get('/:id', async (req, res) => {
  const recipient = await findOr404(req, res);
  if (recipient) res.json(recipient);
});

// POST /recipients — создать
router.post('/', async (req, res) => {
  const errors = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  const recipient = await Recipient.create({ name: text(req.body.name), city: text(req.body.city), wish: text(req.body.wish) });
  res.status(201).json(recipient);
});

// PUT /recipients/:id — изменить
router.put('/:id', async (req, res) => {
  const recipient = await findOr404(req, res);
  if (!recipient) return;
  const errors = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  await recipient.update({ name: text(req.body.name), city: text(req.body.city), wish: text(req.body.wish) });
  res.json(recipient);
});

// DELETE /recipients/:id — удалить получателя и все его подарки
router.delete('/:id', async (req, res) => {
  const recipient = await findOr404(req, res);
  if (!recipient) return;
  const deletedGifts = await Gift.destroy({ where: { recipientId: recipient.id } });
  await recipient.destroy();
  res.json({ message: 'Получатель удалён', id: recipient.id, deletedGifts });
});

module.exports = router;
