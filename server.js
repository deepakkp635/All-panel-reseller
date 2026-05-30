const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const validatedUTRs = new Set();

app.post("/api/verify-payment", (req, res) => {
    const { utr, amount } = req.body;

    if (!utr || utr.length !== 12) {
        return res.json({ success: false, message: "❌ Wrong UTR! Check digits again." });
    }

    if (validatedUTRs.has(utr)) {
        return res.json({ success: false, message: "❌ Security Alert: This UTR is already processed!" });
    }

    // Testing configuration rule
    if (utr === "123456789012") {
        validatedUTRs.add(utr);
        return res.json({ success: true, message: "✅ Success! Wait for verification. Processing your order..." });
    } else {
        // Agar koi aur random text daalega toh direct wrong setup notification jayegi
        return res.json({ success: false, message: "❌ Wrong UTR! No payment recorded on this string." });
    }
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`ALL SMM PANEL core systems activated on port ${PORT}`);
});
