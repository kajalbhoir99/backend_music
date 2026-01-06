const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// CREATE PLAYLIST
router.post("/playlists", async (req, res) => {
  const { user_id, name } = req.body;

  const { data, error } = await supabase
    .from("playlists")
    .insert([{ user_id, name }])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data[0]);
});

// GET USER PLAYLISTS
router.get("/playlists/:userId", async (req, res) => {
  const { userId } = req.params;

  const { data, error } = await supabase
    .from("playlists")
    .select("*")
    .eq("user_id", userId);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
});

// ADD TRACK TO PLAYLIST
router.post("/playlists/add", async (req, res) => {
  const { playlist_id, track_id } = req.body;

  const { error } = await supabase
    .from("playlist_tracks")
    .insert([{ playlist_id, track_id }]);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Track added to playlist" });
});

// GET PLAYLIST TRACKS
router.get("/playlist/:playlistId", async (req, res) => {
  const { playlistId } = req.params;

  const { data, error } = await supabase
    .from("playlist_tracks")
    .select("tracks(*)")
    .eq("playlist_id", playlistId);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data.map((item) => item.tracks));
});

module.exports = router;
