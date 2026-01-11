const User = require("../../Db/users/user");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("req.body--",req.body);

    // 1. Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check if user already exists
    const existingUser = await User.getUserById({ email });
     console.log("existingUser--",existingUser)
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role:'user'
    });

    // 5. Generate JWT
    const token = jwt.sign( { id: user._id, email: user.email }, process.env.JWT_SECRETE,{ expiresIn: "1d" });
    const refresh = generateRefreshToken(user);

    // 6. Response
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      token,
      refresh
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("req.body--",req.body)
    // 1. Validate required fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email & Password required" });
    }

    // 2. Find user
    const user = await User.getUserById({ email });
    console.log("users--",user)
    if (!user) {
      return res.status(401).json({ message: "user not exist" });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid  password" });
    }

    // 4. Generate JWT
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRETE,{ expiresIn: "1d" });
    const refresh = generateRefreshToken(user)

    // 5. Response
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      token,
      refresh
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user._id },process.env.JWT_REFRESH_SECRET,{ expiresIn: "7d" });
};

const generateAccessToken = (user) => {return jwt.sign({ id: user._id, email: user.email },process.env.JWT_SECRETE,{ expiresIn: "1h" });
}
exports.logout = async (req, res) => {
  try {
    const cookieToken = req.cookies.refreshToken;
    if (!cookieToken) return res.sendStatus(204);

    await User.updateOne({ refreshToken: cookieToken }, { $unset: { refreshToken: 1 } });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "strict"
    });

    res.json({ message: "Logged out" });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


exports.refreshToken = async (req, res) => {
  try {
    const cookieToken = req.cookies.refreshToken;
    if (!cookieToken) return res.status(401).json({ message: "No refresh token" });

    const user = await User.getUserById({ refreshToken: cookieToken });
    if (!user) return res.status(403).json({ message: "Forbidden" });

    jwt.verify(cookieToken, process.env.JWT_REFRESH_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ message: "Invalid refresh token" });

      const accessToken = generateAccessToken(user);
      res.json({ accessToken });
    });
  } catch (err) {
    console.error("Refresh error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.profile = async(req,res)=>{

  try {
     return ;
    
  } catch (error) {
    
  }
}