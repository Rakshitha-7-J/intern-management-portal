const express = require('express');
const interns = require('../data/interns.json');

const router = express.Router();

router.get('/interns', (req, res) => {
  res.json(interns);
});

router.get('/interns/:id', (req, res) => {
  const intern = interns.find((item) => item.id === Number(req.params.id));

  if (!intern) {
    return res.status(404).json({ message: 'Intern not found' });
  }

  res.json(intern);
});

module.exports = router;
