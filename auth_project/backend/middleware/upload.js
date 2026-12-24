
import multer from "multer";

// Image memory mein temporarily store hogi
const storage = multer.memoryStorage();

// Image validation
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images are allowed!"), false);
  }
};

// Multer configuration
const upload = multer({
  storage: storage,

  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB
  },

  fileFilter: fileFilter
});

export default upload;
