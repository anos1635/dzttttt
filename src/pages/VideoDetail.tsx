import { Video } from '../lib/supabase';
import { Calendar } from 'lucide-react';

interface VideoDetailProps {
  video: Video;
  onBack: () => void;
}

export default function VideoDetail({ video, onBack }: VideoDetailProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <button
          onClick={onBack}
          className="mb-6 text-blue-600 hover:text-blue-800 font-semibold"
        >
          ← Retour
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="aspect-video">
            <iframe
              src={video.video_link}
              className="w-full h-full"
              allowFullScreen
            />
          </div>

          <div className="p-4 sm:p-6 md:p-8">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {video.title}
            </h1>

            <div className="flex items-center gap-2 text-gray-600 text-sm mb-6 pb-6 border-b">
              <Calendar size={16} />
              <span>{formatDate(video.published_at)}</span>
            </div>

            <div className="text-sm sm:text-base text-gray-800 leading-relaxed">
              {video.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
