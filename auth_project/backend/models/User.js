import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: false,
    select: false
  },

   // Profile Image URL
  profileImage: {
    type: String,
    default: ""
  },

  // Cloudinary Public ID
  cloudinaryPublicId: {
    type: String,
    default: ""
  },

  //google auth provider
  authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
    googleId: { type: String, unique: true, sparse: true }, // Add this line
    profilePicture: { type: String }, // Add this line if not already there

}, { timestamps: true });


const User = mongoose.model("User", userSchema);
console.log("Collection Name:", User.collection.name);

export default User;