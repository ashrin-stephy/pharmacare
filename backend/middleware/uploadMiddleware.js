import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ['.jpg', '.jpeg', '.png'];
  const extension = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(extension)) {
    cb(null, true);
  } else {
    cb(new Error('Only images are allowed')); 
  }
};

const upload = multer({ storage, fileFilter });
export default upload;
