
import React from 'react';
import { DownloadIcon, DeleteIcon } from './Icons';
import type { GeneratedImage } from '../types';

interface ImageCardProps {
  image: GeneratedImage;
  onDelete: (id: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `unique-studio-ai-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
      <img src={image.url} alt={image.prompt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300">
        <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button onClick={handleDownload} className="p-2 bg-gray-800 bg-opacity-70 rounded-full text-white hover:bg-purple-600 transition-colors">
            <DownloadIcon className="w-5 h-5" />
          </button>
          <button onClick={() => onDelete(image.id)} className="p-2 bg-gray-800 bg-opacity-70 rounded-full text-white hover:bg-red-600 transition-colors">
            <DeleteIcon className="w-5 h-5" />
          </button>
        </div>
        <p className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
          {image.prompt}
        </p>
      </div>
    </div>
  );
};

export default ImageCard;
