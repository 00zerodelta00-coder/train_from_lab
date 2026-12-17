const express = require('express');
const { Recipient, Gift, STATUSES } = require('../models');
const { isFilled, text, toId } = require('./util');

const router = express.Router();

async function validate(body) {
  const errors = {};
  if (!isFilled(body.title)) errors.title = 'Название обязательно';
  if (!STATUSES.includes(body.status)) errors.status = 'Статус: «в работе» или «упакован»';
  const recipientId = toId(body.recipientId);
  if (!recipientId) errors.recipientId = 'Выберите получателя (число)';
  else if (!(await Recipient.findByPk(recipientId))) errors.recipientId = 'Получатель с таким id не найден';
  return errors;
}

const fromBody = (body) => ({
  title: text(body.title),
  description: text(body.description),
  status: body.status,
  recipientId: toId(body.recipientId)
});

async function findOr404(req, res) {
  const id = toId(req.params.id);
  const gift = id && (await Gift.findByPk(id));
  if (!gift) res.status(404).json({ error: 'Подарок не найден' });
  return gift;
}

// GET /gifts и GET /gifts?recipientId=1
router.get('/', async (req, res) => {
  const where = {};
  if (req.query.recipientId !== undefined) where.recipientId = toId(req.query.recipientId) || 0;
  res.json(await Gift.findAll({ where, order: [['id', 'ASC']] }));
});

// GET /gifts/:id
router.get('/:id', async (req, res) => {
  const gift = await findOr404(req, res);
  if (gift) res.json(gift);
});

// POST /gifts
router.post('/', async (req, res) => {
  const errors = await validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  res.status(201).json(await Gift.create(fromBody(req.body)));
});

// PUT /gifts/:id
router.put('/:id', async (req, res) => {
  const gift = await findOr404(req, res);
  if (!gift) return;
  const errors = await validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Не заполнены обязательные поля', fields: errors });
  await gift.update(fromBody(req.body));
  res.json(gift);
});

// DELETE /gifts/:id
router.delete('/:id', async (req, res) => {
  const gift = await findOr404(req, res);
  if (!gift) return;
  await gift.destroy();
  res.json({ message: 'Подарок удалён', id: gift.id });
});

module.exports = router;
