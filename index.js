import express from "express";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(express.json());

// Supabase Client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Health Check
app.get("/", (req, res) => {
  res.send("RB Accountant is running ✅");
});

// Webhook Endpoint
app.post("/webhook", async (req, res) => {
  try {
    console.log("Webhook received:", req.body);

    // مثال: حفظ البيانات في جدول webhook_logs
    const { error } = await supabase
      .from("webhook_logs")
      .insert([
        {
          payload: req.body
        }
      ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return res.status(500).json({ success: false, error: error.message });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ success: false });
  }
});

// Start Server (Render يحتاج PORT)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
