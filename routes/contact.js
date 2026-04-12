const express = require('express');
const router = express.Router();
const { saveContactMessage, getContacts } = require('../controllers/contactController');

router.get('/', getContacts);
router.post('/', saveContactMessage);

module.exports = router;
