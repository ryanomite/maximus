const AUTH_SECRET = process.env.AUTH_SECRET;

const authMiddleware = (req, res, next) => {
  const token = req.query.auth 
    || req.headers['x-auth-token'] 
    || req.cookies.auth_token;

  if (!token || token !== AUTH_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Mirror auth to localStorage via response header
  res.setHeader('X-Auth-Token', token);
  
  next();
};

module.exports = authMiddleware;
