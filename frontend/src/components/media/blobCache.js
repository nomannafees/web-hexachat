import api from "../../../lib/api";

const cache = new Map(); // downloadUrl -> Promise<blobUrl>

export function getBlobUrl(downloadUrl) {
  if (!cache.has(downloadUrl)) {
    cache.set(
      downloadUrl,
      api
        .get(downloadUrl, { responseType: "blob" })
        .then((response) => URL.createObjectURL(response.data))
        .catch((error) => {
          cache.delete(downloadUrl);
          throw error;
        })
    );
  }
  return cache.get(downloadUrl);
}