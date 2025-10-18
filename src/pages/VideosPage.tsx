import { useEffect, useState } from 'react';
import { supabase, Video } from '../lib/supabase';
import VideoCard from '../components/VideoCard';
import { ChevronLeft } from 'lucide-react';

interface VideosPageProps {
  onVideoClick: (video: Video) => void;
  onBack: () => void;
}

export default function VideosPage({ onVideoClick, onBack }: VideosPageProps) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    setLoading(true);

    const { data } = await supabase
      .from('videos')
      .select('*')
      .order('published_at', { ascending: false });

    if (data) {
      setVideos(data);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#2785B2] hover:text-[#1b6f8f] font-semibold mb-6"
        >
          <ChevronLeft size={20} />
          Retour à l'accueil
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-8">Vidéos</h1>

        {videos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Aucune vidéo disponible.</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onClick={() => onVideoClick(video)}
                />
              ))}
            </div>

            {/* Espace publicitaire */}
            {videos.length > 8 && (
              <div className="my-12">
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-12 text-center border-2 border-dashed border-gray-300">
                  <p className="text-gray-600 text-sm mb-2">Espace publicitaire</p>
                  <p className="text-3xl font-bold text-gray-800">970 x 250</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
