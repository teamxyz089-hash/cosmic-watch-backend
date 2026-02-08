require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  API_KEY: process.env.api_key,
  START_DATE: process.env.START_DATE || '2026-02-07',
  END_DATE: process.env.END_DATE || '2026-02-14',
  CLOSE_THRESHOLD_KM: Number(process.env.CLOSE_THRESHOLD_KM) || 75000
};
