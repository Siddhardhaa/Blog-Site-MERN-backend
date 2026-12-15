const express = require("express");
const router = express.Router();
const { upload, uploadBufferToCloudinary } = require("../../utils/cloudinary");

router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer);
    return res.status(200).json({
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });
  } catch (err) {
    return res.status(500).json({ error: "Upload failed", details: err.message });
  }
});

module.exports = router;