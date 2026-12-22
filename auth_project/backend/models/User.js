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
    required: true,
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
  }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
console.log("Collection Name:", User.collection.name);

export default User;