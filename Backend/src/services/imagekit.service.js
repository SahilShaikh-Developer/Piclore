const { NotFoundError } = require("@imagekit/nodejs");
const { getImageKitClient } = require("../config/imagekit");

/**
 * Deletes a file from ImageKit by fileId. Empty IDs and 404 Not Found
 * responses are treated as no-ops; any other error is rethrown.
 */
async function deleteImageKitFile(fileId) {
  if (typeof fileId !== "string" || fileId.trim().length === 0) {
    return;
  }

  try {
    await getImageKitClient().files.delete(fileId);
  } catch (err) {
    if (err instanceof NotFoundError || err?.status === 404) {
      return;
    }
    throw err;
  }
}

module.exports = {
  deleteImageKitFile,
};
