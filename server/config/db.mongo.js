const mongoose = require('mongoose');

async function connectMongo() {
  const dbName = process.env.DB_NAME || 'suhradam_PROD';
  const uri =
    process.env.MONGO_URI ||
    `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_SERVER}/${dbName}?authMechanism=DEFAULT&authSource=admin`;

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.info(`Database Connected : ${process.env.DB_USER || ''} - ${dbName}`);
  } catch (error) {
    console.log('DB Connection Error ', error);
    throw error;
  }
}

// Connect automatically in normal runs; tests can set SKIP_DB_CONNECT.
if (process.env.SKIP_DB_CONNECT !== 'true' && process.env.SKIP_DB_CONNECT !== '1') {
  connectMongo();
}

module.exports = { connectMongo };
