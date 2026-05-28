const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const apiRoutes = require('./src/routes/api');
app.use('/api', apiRoutes);


app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File size limit exceeded. Max size allowed is 5MB.'
      });
    }
    return res.status(400).json({
      success: false,
      message: `Upload error: ${err.message}`
    });
  } else if (err) {
    return res.status(400).json({
      success: false,
      message: err.message || 'An unexpected error occurred during request processing.'
    });
  }
  next();
});


app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`[+] KOC&G INC Server is running in ${process.env.DEVELOPMENT_MODE === 'true' ? 'DEVELOPMENT' : 'PRODUCTION'} mode`);
  console.log(`[+] Local URL: http://localhost:${PORT}`);
  console.log(`====================================================`);
});
