const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const catRoutes = require('./routes/catRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/cats', catRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'CatGo API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
