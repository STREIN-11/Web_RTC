const express = require("express");
const cors = require("cors");
const { AccessToken } = require("livekit-server-sdk");

const app = express();
app.use(cors());

const API_KEY = "APIt3oyChhvkCZR";
const API_SECRET = "UfyJZtetDVLHmF5KAQEV5xYMTrxQqqRC63jIGoVztIb";
const LIVEKIT_URL = "wss://holobox-webrtc-5uj4xx8a.livekit.cloud";

app.get("/token", async (req, res) => {
  const room = req.query.room || "test-room";
  const identity = req.query.identity || "obs-user";

  const token = new AccessToken(API_KEY, API_SECRET, {
    identity,
  });

  token.addGrant({
    room,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
  });

  const jwt = await token.toJwt(); // 🔥 FIX HERE

  res.json({
    token: jwt,
    url: LIVEKIT_URL,
  });
});

app.listen(3000, () =>
  console.log("Token server running on http://localhost:3000")
);
