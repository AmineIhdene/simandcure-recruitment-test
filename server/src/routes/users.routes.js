const express = require('express');
const usersService = require('../services/users.service');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(usersService.findAll());
});

router.get('/:id', (req, res) => {
  const { id } = req.params;

  if (!/^-?\d+$/.test(id)) {
    return res.status(400).json({ message: 'User id must be an integer' });
  }

  const user = usersService.findById(Number(id));

  if (!user) {
    return res.status(404).json({ message: `User ${id} not found` });
  }

  return res.json(user);
});

module.exports = router;
