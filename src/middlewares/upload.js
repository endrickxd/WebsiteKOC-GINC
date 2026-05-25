const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure that the uploads directory exists in the project root
const uploadDir = path.resolve(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure storage with diskStorage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Sanitize filename and append unique timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileExt = path.extname(file.originalname).toLowerCase();
    const baseName = path.basename(file.originalname, fileExt)
      .replace(/[^a-zA-Z0-9]/g, '_'); // Replace non-alphanumeric with underscores
    cb(null, `${baseName}-${uniqueSuffix}${fileExt}`);
  }
});

// Strictly allow only PDF files for careers submission
const fileFilter = (req, file, cb) => {
  const isPdfMime = file.mimetype === 'application/pdf';
  const isPdfExt = path.extname(file.originalname).toLowerCase() === '.pdf';

  if (isPdfMime && isPdfExt) {
    return cb(null, true);
  }
  cb(new Error('Only PDF files are allowed (.pdf)'), false);
};

// Create multer instance
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 Megabytes limit
  },
  fileFilter: fileFilter
});

module.exports = upload;
