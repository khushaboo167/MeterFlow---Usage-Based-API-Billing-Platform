const mongoose = require('mongoose');

async function connectDatabase() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/meterflow';

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  console.log('Connected to MongoDB');
}

module.exports = connectDatabase;
