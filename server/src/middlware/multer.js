const multer = require("multer");
const path = require("path");

/**
 * Configuration Constants
 */
const UPLOAD_DIRECTORY = "uploads/";
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/jpg"];

/**
 * Storage Engine Configuration
 * Customizes the destination directory and renames files to prevent collisions.
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIRECTORY);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const extension = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${extension}`);
  },
});

/**
 * File Filter
 * Validates the file type based on MIME types.
 */
const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const error = new Error(`Invalid file type: ${file.mimetype}. Only JPG, JPEG, and PNG are supported.`);
    error.code = "LIMIT_FILE_TYPES";
    cb(error, false);
  }
};

/**
 * Multer Upload Instance
 */
const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter,
});

module.exports = upload;