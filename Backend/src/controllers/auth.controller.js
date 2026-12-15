const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { config, cookieOptions } = require("../config/env");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESERVED_USERNAMES = new Set([
  "me",
  "search",
  "login",
  "register",
  "logout",
  "api",
  "admin",
]);

async function registerController(req, res) {
  const { username, email, password, bio, profileImage } = req.body || {};

  if (typeof username !== "string" || username.trim().length === 0) {
    return res.status(400).json({
      message: "Username is required",
    });
  }

  const trimmedUsername = username.trim();
  if (RESERVED_USERNAMES.has(trimmedUsername.toLowerCase())) {
    return res.status(400).json({
      message: "This username is not available",
    });
  }
  if (trimmedUsername.length < 3) {
    return res.status(400).json({
      message: "Username must be at least 3 characters",
    });
  }
  if (trimmedUsername.length > 30) {
    return res.status(400).json({
      message: "Username must be at most 30 characters",
    });
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail.length > 254) {
    return res.status(400).json({
      message: "Email must be at most 254 characters",
    });
  }
  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return res.status(400).json({
      message: "Enter a valid email address",
    });
  }

  if (typeof password !== "string" || password.trim().length === 0) {
    return res.status(400).json({
      message: "Password is required",
    });
  }
  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters",
    });
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({
      message: "Password must be at most 72 bytes",
    });
  }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username: trimmedUsername }, { email: normalizedEmail }],
  });

  if (isUserAlreadyExists) {
    return res.status(409).json({
      message:
        isUserAlreadyExists.email === normalizedEmail
          ? "Email already exists"
          : "Username already exists",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username: trimmedUsername,
    email: normalizedEmail,
    bio,
    profileImage,
    password: hash,
  });

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    config.jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token, cookieOptions);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      email: user.email,
      username: user.username,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

async function loginController(req, res) {
  const { username, email, password } = req.body || {};

  const hasUsername = typeof username === "string" && username.trim().length > 0;
  const hasEmail = typeof email === "string" && email.trim().length > 0;
  const hasPassword = typeof password === "string" && password.trim().length > 0;

  if ((!hasUsername && !hasEmail) || !hasPassword) {
    return res.status(400).json({
      message: "Username and password are required",
    });
  }

  const lookupFilters = [];
  if (hasUsername) {
    lookupFilters.push({ username: username.trim() });
  }
  if (hasEmail) {
    lookupFilters.push({ email: email.trim().toLowerCase() });
  }

  const user = await userModel.findOne({
    $or: lookupFilters,
  }).select("+password");
  if (!user) {
    return res.status(409).json({
      message: "User not found",
    });
  }



  const isPasswordValid = await bcrypt.compare(password,user.password)

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "password invalid",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    config.jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  res.cookie("token", token, cookieOptions);

  res.status(200).json({
    message: "User loggedIn successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}

async function getMeController(req,res){
   const userId = req.user.id

   const user = await userModel.findById(userId)

   if (!user) {
     return res.status(401).json({
       message: "User not found",
     });
   }

   res.status(200).json({
    user:{
      username:user.username,
      email:user.email,
      bio:user.bio,
      profileImage:user.profileImage
    }
   })
}

async function logoutController(req, res) {
  res.clearCookie("token", cookieOptions);

  res.status(200).json({
    message: "Logged out successfully",
  });
}

module.exports = {
  registerController,
  loginController,
  getMeController,
  logoutController,
};
