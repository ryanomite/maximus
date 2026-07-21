const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Public routes
router.post('/auth/verify', (req, res) => {
  const { secret } = req.body;
  if (secret === process.env.AUTH_SECRET) {
    res.json({ authenticated: true });
  } else {
    res.status(401).json({ error: 'Invalid secret' });
  }
});

// Protected routes
router.use('/workouts', auth, require('./workouts'));
router.use('/routines', auth, require('./routines'));
router.use('/exercises', auth, require('./exercises'));
router.use('/goals', auth, require('./goals'));
router.use('/trainer', auth, require('./trainer'));
router.get('/sync', auth, require('./sync'));

module.exports = router;
