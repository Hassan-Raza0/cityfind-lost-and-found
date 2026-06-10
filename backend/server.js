const express    = require('express');
const cors       = require('cors');
const dotenv     = require('dotenv');
const connectDB  = require('./config/db');

dotenv.config();
const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/items',  require('./routes/itemRoutes'));
app.use('/api/claims', require('./routes/claimRoutes'));
app.use('/api/stats',  require('./routes/statsRoutes'));

app.get('/', (req, res) => res.json({ message: 'CityFind API is running 🔍', version: '1.0.0' }));

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 CityFind API running on port ${PORT}`));
