import asyncHandler from 'express-async-handler';
import cloudinary from '../config/cloudinaryConfig.js';

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No image file uploaded');
  }

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: 'pharmacare/medicines',
    resource_type: 'image',
  });

  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
});

export { uploadImage };
