const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.resolve(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileExt = path.extname(file.originalname).toLowerCase();
    const baseName = path.basename(file.originalname, fileExt)
      .replace(/[^a-zA-Z0-9]/g, '_'); // Replace non-alphanumeric with underscores
    cb(null, `${baseName}-${uniqueSuffix}${fileExt}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'resume') {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = path.extname(file.originalname).toLowerCase() === '.pdf';
    if (isPdfMime && isPdfExt) {
      return cb(null, true);
    }
    cb(new Error('Only PDF files are allowed (.pdf)'), false);
  } else if (file.fieldname === 'image') {
    const isImgMime = file.mimetype.startsWith('image/');
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
    const isImgExt = allowedExts.includes(path.extname(file.originalname).toLowerCase());
    if (isImgMime && isImgExt) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed (.jpg, .jpeg, .png, .webp)'), false);
  } else {
    cb(null, true);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 
  },
  fileFilter: fileFilter
});

module.exports = upload;
