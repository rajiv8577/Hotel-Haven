const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js")
const userController = require("../controller/user.js");
const user = require("../models/user");

// SignUp form
router.get("/signup", userController.renderSignUpForm)

// SignUp
router.post("/signup", wrapAsync(userController.signUp))

// Login form
router.get("/login", userController.renderLoginForm)

// Login
router.post("/login", saveRedirectUrl,passport.authenticate("local", {failureRedirect: "/login", failureFlash: true}), userController.login)

// Logout
router.get("/logout", userController.logout)

module.exports = router;