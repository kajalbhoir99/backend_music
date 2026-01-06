const express = require("express");
const router = express.Router();
const multer = require("multer");
const supabase = require("../supabaseClient");

const storage = multer.memoryStorage();
const upload = multer({ storage });

// UPLOAD TRACK (ADMIN)
router.post(
  "/admin/upload",
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "cover", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { title, artist, category } = req.body;
      const audioFile = req.files.audio[0];
      const coverFile = req.files.cover[0];

      // upload audio
      const audioPath = `audio-${Date.now()}-${audioFile.originalname}`;
      await supabase.storage
        .from("audio-files")
        .upload(audioPath, audioFile.buffer, {
          contentType: audioFile.mimetype,
        });

      const audioUrl = supabase.storage
        .from("audio-files")
        .getPublicUrl(audioPath).data.publicUrl;

      // upload cover
      const coverPath = `cover-${Date.now()}-${coverFile.originalname}`;
      await supabase.storage
        .from("cover-images")
        .upload(coverPath, coverFile.buffer, {
          contentType: coverFile.mimetype,
        });

      const coverUrl = supabase.storage
        .from("cover-images")
        .getPublicUrl(coverPath).data.publicUrl;

      // save to DB
      const { error } = await supabase.from("tracks").insert([
        {
          title,
          artist,
          category,
          audio_url: audioUrl,
          cover_url: coverUrl,
        },
      ]);

      if (error) throw error;

      res.json({ message: "✅ Track uploaded successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
