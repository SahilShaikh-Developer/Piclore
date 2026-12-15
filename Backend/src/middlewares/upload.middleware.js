const multer = require("multer");

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

class InvalidFileTypeError extends Error {
  constructor() {
    super("Only JPEG, PNG, WebP or GIF images are allowed");
    this.name = "InvalidFileTypeError";
  }
}

function isMalformedMultipartError(err) {
  const message = err?.message || "";
  return (
    message.startsWith("Multipart:") || message === "Unexpected end of form"
  );
}

/**
 * Builds a single-file memory-storage image upload middleware with size/MIME checks.
 */
function createImageUploadMiddleware({ fieldName, maxSizeMB }) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: maxSizeMB * 1024 * 1024,
      files: 1,
    },
    fileFilter(req, file, cb) {
      if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
        return cb(new InvalidFileTypeError());
      }
      cb(null, true);
    },
  });

  const singleUpload = upload.single(fieldName);

  return function imageUploadMiddleware(req, res, next) {
    singleUpload(req, res, (err) => {
      if (!err) {
        return next();
      }

      if (err instanceof InvalidFileTypeError) {
        return res.status(400).json({
          message: err.message,
        });
      }

      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(413).json({
            message: `Image is too large (max ${maxSizeMB} MB)`,
          });
        }

        if (
          err.code === "LIMIT_UNEXPECTED_FILE" ||
          err.code === "LIMIT_FILE_COUNT"
        ) {
          return res.status(400).json({
            message: "Unexpected file field",
          });
        }

        return res.status(400).json({
          message: "Invalid upload",
        });
      }

      if (isMalformedMultipartError(err)) {
        return res.status(400).json({
          message: "Invalid upload",
        });
      }

      return next(err);
    });
  };
}

const avatarUpload = createImageUploadMiddleware({
  fieldName: "avatar",
  maxSizeMB: 5,
});

const postImageUpload = createImageUploadMiddleware({
  fieldName: "image",
  maxSizeMB: 8,
});

module.exports = {
  avatarUpload,
  postImageUpload,
};
