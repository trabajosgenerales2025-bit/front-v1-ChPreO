// src/hooks/useImageUpload.ts
import imageCompression from 'browser-image-compression';

export const useImageUpload = () => {
  const compress = async (file: File) => {
    const options = {
      maxSizeMB: 0.2, // Reducimos a 200KB (Ahorro masivo en AWS S3)
      maxWidthOrHeight: 1280,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      return compressedFile;
    } catch (error) {
      console.error("Error comprimiendo imagen:", error);
      return file;
    }
  };

  return { compress };
};