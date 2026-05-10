const express = require('express');
const router  = express.Router();
const { body, query, validationResult } = require('express-validator');
const { createBooking, updateBookingStatus, getBookingsByEmail } = require('../controllers/bookingController');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  next();
};

router.post('/',
  [
    body('expertId').notEmpty().withMessage('Expert ID is required'),
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').matches(/^[0-9+\-\s()]{7,15}$/).withMessage('Valid phone is required'),
    body('date').notEmpty().withMessage('Date is required'),
    body('timeSlot').notEmpty().withMessage('Time slot is required'),
  ],
  validate,
  createBooking
);

router.patch('/:id/status',
  [body('status').notEmpty().withMessage('Status is required')],
  validate,
  updateBookingStatus
);

router.get('/',
  [query('email').isEmail().withMessage('Valid email required')],
  validate,
  getBookingsByEmail
);

module.exports = router;