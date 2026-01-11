const router = require("express").Router();
const passport = require("passport");
require("../config/passport");
const { oauthCallback } = require("../controller/auth.controller");

// Redirect to Google login
router.get("/google",passport.authenticate("google", { scope: ["profile", "email"] }));

// Google callback
router.get("/google/callback",passport.authenticate("google", { session: false }),oauthCallback);

module.exports = router;
