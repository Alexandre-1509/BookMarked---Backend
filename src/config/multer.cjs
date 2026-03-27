const multer = require("multer");
const { resolve } = require("path");

module.exports = {
  storage: multer.diskStorage({
    destination: resolve(__dirname, "..", "..", "uploads"),
    filename: (_req, file, cb) => {
      const filename = `${Date.now()}-${file.originalname}`;
      return cb(null, filename);
    },
  }),
};
