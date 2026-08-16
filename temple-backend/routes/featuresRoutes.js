const express = require('express');
const router = express.Router();

// ☀️ Daily Spiritual Feed API
router.get('/daily-feed', async (req, res) => {
  try {
    // Yeh data future mein MongoDB se aayega, abhi hum ise API se bhej rahe hain
    const feedData = {
      shlokOfTheDay: {
        sanskrit: "त्वमेव माता च पिता त्वमेव ।\nत्वमेव बन्धुश्च सखा त्वमेव ॥\nत्वमेव विद्या द्रविणम् त्वमेव ।\nत्वमेव सर्वम् मम देव देव ॥",
        meaning: "You are my Mother, You are my Father. You are my Relative, You are my Friend. You are my Knowledge, You are my Wealth. You are my All in All, O Lord of Lords."
      },
      quoteOfTheDay: {
        text: "You have to grow from the inside out. None can teach you, none can make you spiritual. There is no other teacher but your own soul.",
        author: "Swami Vivekananda"
      },
      templeEvents: [
        { id: 1, title: "Mahakaleshwar Bhasma Aarti", status: "Live Now", type: "live" },
        { id: 2, title: "Tirupati Balaji Brahmotsavam Preparation", status: "Upcoming", type: "news" },
        { id: 3, title: "Mata Vaishno Devi Helicopter Booking Open", status: "Alert", type: "alert" }
      ]
    };
    
    res.json(feedData);
  } catch (err) {
    console.error("Features API Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;