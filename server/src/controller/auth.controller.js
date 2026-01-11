const User = require("../Db/users/user");
const { generateTokens } = require("../utility/helper");

exports.oauthCallback = async (req, res) => {
  try {
    const user = req.user;
    console.log("user--",user)

    const { accessToken, refreshToken } = generateTokens(user);

    await User.findByIdAndUpdate(user._id, { refreshToken });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    // return res.redirect(`${process.env.CLIENT_URL}/dashboard`);
    return res.redirect(`${process.env.CLIENT_URL}/google-success?access=${accessToken}&refresh=${refreshToken}&userName=${user.name}&userImage=${user.image}`);


  } catch (err) {
    console.log("error",err)
    return res.status(500).json({ success: false, message: err.message });
  }
};
