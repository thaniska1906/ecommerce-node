const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Order API working!');
});

module.exports = router;
