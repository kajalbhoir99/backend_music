const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// GET ALL TRACKS
router.get("/tracks", async (req, res) => {
  const { search, category } = req.query;

  let query = supabase.from("tracks").select("*");

  if (search) {
    query = query.ilike("title", `%${search}%`);
  }

  if (category && category !== "All") {
    query = query.eq("category", category);
  }

  const { data, error } = await query.order("created_at", {
    ascending: false,
  });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

module.exports = router;
