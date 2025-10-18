import { Article } from '../lib/supabase';
import { Calendar, User, Tag } from 'lucide-react';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

export default function ArticleDetail({ article, onBack }: ArticleDetailProps) {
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

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {article.main_image && (
            <img
              src={article.main_image}
              alt={article.title}
              className="w-full h-48 sm:h-64 md:h-96 object-cover"
            />
          )}

          <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-4">
              <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold">
                {article.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-gray-600 text-xs sm:text-sm mb-6 pb-6 border-b">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{formatDate(article.published_at)}</span>
              </div>
            </div>

            <div className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed">
              {article.summary}
            </div>

            <div className="prose max-w-none mb-8">
              <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                {article.content}
              </div>
            </div>

            {article.video_embed && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Vidéo</h3>
                <div className="aspect-video">
                  <iframe
                    src={article.video_embed}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {article.gallery && article.gallery.length > 0 && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Galerie</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {article.gallery.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
            )}

            {article.tags && article.tags.length > 0 && (
              <div className="flex items-center gap-3 flex-wrap">
                <Tag size={18} className="text-gray-600" />
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
