const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middlewares/auth.middleware");
const {
  loginIpLimiter,
  loginUserLimiter,
  registerLimiter,
} = require("../middlewares/rateLimit.middleware");
const authRouter = express.Router();

authRouter.post("/register", registerLimiter, authController.registerController);

authRouter.post(
  "/login",
  loginIpLimiter,
  loginUserLimiter,
  authController.loginController,
);

authRouter.post("/logout", authController.logoutController);

authRouter.get("/get-me",identifyUser,authController.getMeController)

module.exports = authRouter;
