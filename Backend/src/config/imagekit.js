const ImageKit = require("@imagekit/nodejs");
const { config } = require("./env");

let client = null;

/**
 * Returns a shared lazily-initialized ImageKit client instance.
 */
function getImageKitClient() {
  if (!client) {
    client = new ImageKit({
      privateKey: config.imagekitPrivateKey,
    });
  }
  return client;
}

module.exports = {
  getImageKitClient,
};
