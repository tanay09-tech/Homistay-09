const express = require("express");
const router = express.Router();
const passport = require("passport");

const { savedRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user");

// SIGNUP
router
  .route("/signup")
  .get(userController.renderSignup)
  .post(userController.signup);

// LOGIN
router
  .route("/login")
  .get(userController.renderLogin)
  .post(
    savedRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  );

// LOGOUT (cannot group — only GET)
router.route("/logout").get(userController.logout);

module.exports = router;