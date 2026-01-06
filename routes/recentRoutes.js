const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// SAVE / UPDATE RECENTLY PLAYED
router.post("/recent", async (req, res) => {
  const { user_id, track_id, last_position } = req.body;

  const { error } = await supabase
    .from("recently_played")
    .upsert(
      {
        user_id,
        track_id,
        last_position,
        updated_at: new Date(),
      },
      { onConflict: ["user_id", "track_id"] }
    );

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Recently played saved" });
});

// GET RECENTLY PLAYED
router.get("/recent/:userId", async (req, res) => {
  const { userId } = req.params;

  const { data, error } = await supabase
    .from("recently_played")
    .select("track_id, last_position, tracks(*)")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
});

module.exports = router;
