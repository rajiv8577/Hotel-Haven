const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js")
const userController = require("../controller/user.js");
const user = require("../models/user");

router.route("/signup")
    // SignUp Form
    .get(userController.renderSignUpForm)
    // SignUp
    .post(wrapAsync(userController.signUp));

router.route("/login")
    // Login Form
    .get(userController.renderLoginForm)
    // Login
    .post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);

// Logout
router.get("/logout", userController.logout)

module.exports = router;