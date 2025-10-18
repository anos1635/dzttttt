import { Article } from '../lib/supabase';

interface ArticleCardProps {
  article: Article;
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
}

export default function ArticleCard({ article, size = 'medium', onClick }: ArticleCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const cardClasses = {
    small: 'flex gap-3 sm:gap-4',
    medium: 'flex flex-col',
    large: 'flex flex-col'
  };

  const imageClasses = {
    small: 'w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0',
    medium: 'w-full h-40 sm:h-48',
    large: 'w-full h-48 sm:h-56 md:h-64'
  };

  return (
    <div
      className={`bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer ${cardClasses[size]}`}
      onClick={onClick}
    >
      {article.main_image && (
        <img
          src={article.main_image}
          alt={article.title}
          className={`object-cover ${imageClasses[size]}`}
        />
      )}
      <div className="p-3 sm:p-4 flex-1">
        <div className="text-xs text-blue-600 font-semibold mb-1 sm:mb-2">{article.category}</div>
        <h3 className={`font-bold text-gray-800 mb-1 sm:mb-2 line-clamp-2 ${size === 'large' ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'}`}>
          {article.title}
        </h3>
        {size !== 'small' && (
          <p className="text-gray-600 text-xs sm:text-sm mb-2 line-clamp-2">{article.summary}</p>
        )}
        <div className="text-xs text-gray-500">
          {formatDate(article.published_at)} • {article.author}
        </div>
      </div>
    </div>
  );
}
