const { Router } = require('express');

const router = Router();

// route to check health of the /api/auth endpoint
router.get('/health', (_req, res) => {
  res.json({ status: 'Auth route is healthy' });
});

module.exports = router;
