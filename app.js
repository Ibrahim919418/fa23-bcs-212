const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

/* =========================
   MONGODB CONNECTION (FINAL FIX)
   ========================= */
mongoose.connect('mongodb://mongo:27017/devopsDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Error:", err));

/* =========================
   SCHEMA
   ========================= */
const userSchema = new mongoose.Schema({
    name: String,
    email: String
});

const User = mongoose.model('User', userSchema);

/* =========================
   ADD USER API
   ========================= */
app.post('/api/add', async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.json({ success: false, message: "⚠️ Name or Email missing" });
        }

        const newUser = new User({ name, email });
        await newUser.save();

        return res.json({ success: true, message: "✅ Added to Database" });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: "❌ DB Error" });
    }
});

/* =========================
   GET USERS API
   ========================= */
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        return res.json({ success: true, data: users });
    } catch (err) {
        return res.json({ success: false, message: "❌ Error fetching data" });
    }
});

/* =========================
   SERVER START
   ========================= */
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});