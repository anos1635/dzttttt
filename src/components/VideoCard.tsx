import { Play } from 'lucide-react';
import { Video } from '../lib/supabase';

interface VideoCardProps {
  video: Video;
  onClick?: () => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  return (
    <div
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={video.thumbnail_image}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white bg-opacity-90 rounded-full p-4">
            <Play size={32} className="text-blue-600" fill="currentColor" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{video.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{video.description}</p>
      </div>
    </div>
  );
}
