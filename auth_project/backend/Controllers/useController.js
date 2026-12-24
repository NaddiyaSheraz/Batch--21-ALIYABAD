
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

// Profile Image Upload Controller
export const uploadProfileImage = async (req, res) => {
  try {
    // Check image
    if (!req.file) {
      return res.status(400).json({
        message: "Please select an image"
      });
    }

    // Find logged-in user
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Upload image to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "profile-images",
          resource_type: "image"
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      stream.end(req.file.buffer);
    });

    // Delete old image after successful new upload
    if (user.cloudinaryPublicId) {
      try {
        await cloudinary.uploader.destroy(
          user.cloudinaryPublicId
        );
      } catch (error) {
        console.log("Old image deletion failed:", error.message);
      }
    }

   // Save new image details in MongoDB
user.profileImage = result.secure_url;
user.cloudinaryPublicId = result.public_id;

const savedUser = await user.save();

console.log("MongoDB Save Successful!");
console.log("User ID:", savedUser._id);
console.log("Profile Image:", savedUser.profileImage);
console.log("Cloudinary Public ID:", savedUser.cloudinaryPublicId);

    await user.save();

    res.status(200).json({
      message: "Profile image uploaded successfully",
      profileImage: user.profileImage,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage
      }
    });

  } catch (error) {
    console.log("Profile Image Error:", error);

    res.status(500).json({
      message: "Profile image upload failed"
    });
  }
};
