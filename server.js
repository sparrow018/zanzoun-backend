const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// قاعدة بيانات بسيطة للرصيد
let users = {
    "player1": { balance: 100.00 }
};

// API: جلب الرصيد
app.get('/api/balance', (req, res) => {
    res.json({ balance: users["player1"].balance });
});

// API: تحديث الرصيد (لعبة)
app.post('/api/update', (req, res) => {
    const { amount } = req.body; // المبلغ اللي ربحتو أو خسرتو
    users["player1"].balance += amount;
    res.json({ newBalance: users["player1"].balance });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
