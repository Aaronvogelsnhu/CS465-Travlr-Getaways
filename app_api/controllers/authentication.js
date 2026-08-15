const passport = require('passport');
const User = require('../models/user');

const register = async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({
      message: 'All fields required'
    });
  }

  try {
    const existingUser = await User.findOne({
      email: req.body.email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'A user with this email already exists'
      });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email
    });

    user.setPassword(req.body.password);
    await user.save();

    return res.status(200).json({
      token: user.generateJWT()
    });
  } catch (error) {
    return res.status(400).json({
      message: 'Unable to register user',
      error: error.message
    });
  }
};

const login = (req, res, next) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({
      message: 'All fields required'
    });
  }

  return passport.authenticate('local', (error, user, info) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json(
        info || { message: 'Authentication failed' }
      );
    }

    return res.status(200).json({
      token: user.generateJWT()
    });
  })(req, res, next);
};

module.exports = {
  register,
  login
};
