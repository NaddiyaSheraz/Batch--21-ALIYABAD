
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential is required",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const {
      sub: googleId,
      email,
      name,
      picture,
      email_verified,
    } = payload;

    if (!email || !email_verified) {
      return res.status(401).json({
        success: false,
        message: "Google email is not verified",
      });
    }

    const normalizedEmail = email.toLowerCase();

    let user = await User.findOne({ googleId });
    let isNewUser = false;

    // Check existing account by email
    if (!user) {
      user = await User.findOne({
        email: normalizedEmail,
      });

      if (user) {
        // Existing account: link Google
        if (user.googleId && user.googleId !== googleId) {
          return res.status(409).json({
            success: false,
            message: "This email is linked to another Google account",
          });
        }

        user.googleId = googleId;
        user.profilePicture = picture || user.profilePicture;
        user.profileImage = user.profileImage || picture || "";
        await user.save();

      } else {
        // First-time Google registration
        user = await User.create({
          name,
          email: normalizedEmail,
          googleId,
          profilePicture: picture || "",
          profileImage: picture || "",
          authProvider: "google",
        });

        isNewUser = true;
      }
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: isNewUser
        ? "New Google account created"
        : "Google login successful",

      isNewUser,
      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage || user.profilePicture || "",
      },
    });

  } catch (error) {
    console.error("Google Login Error:", error);

    return res.status(401).json({
      success: false,
      message: "Google authentication failed",
    });
  }
};

export { googleLogin };
