require("dotenv").config();
const express = require("express");
const cors = require("cors");

const musicRoutes = require("./routes/musicRoutes");
const playlistRoutes = require("./routes/playlistRoutes");
const recentRoutes = require("./routes/recentRoutes");

const adminRoutes = require("./routes/adminRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", musicRoutes);
app.use("/api", playlistRoutes);
app.use("/api", recentRoutes);
app.use("/api", adminRoutes);
app.get("/", (req, res) => {
  res.send("🎵 Music Streaming API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
