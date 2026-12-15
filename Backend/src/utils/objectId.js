const mongoose = require("mongoose");

/**
 * Returns true only for valid 24-character hexadecimal Mongo ObjectId strings.
 */
function isValidObjectId(id) {
  return (
    typeof id === "string" &&
    /^[0-9a-fA-F]{24}$/.test(id) &&
    mongoose.isValidObjectId(id)
  );
}

module.exports = {
  isValidObjectId,
};
