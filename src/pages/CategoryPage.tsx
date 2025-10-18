import { useEffect, useState } from 'react';
import { supabase, Article, Category } from '../lib/supabase';
import ArticleCard from '../components/ArticleCard';
import { ChevronLeft } from 'lucide-react';

interface CategoryPageProps {
  category: Category | 'all';
  onArticleClick: (article: Article) => void;
  onBack: () => void;
}

export default function CategoryPage({ category, onArticleClick, onBack }: CategoryPageProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, [category]);

  const loadArticles = async () => {
    setLoading(true);

    let query = supabase
      .from('articles')
      .select('*')
      .lte('published_at', new Date().toISOString())
      .order('published_at', { ascending: false });

    if (category !== 'all') {
      query = query.eq('category', category);
    }

    const { data } = await query;

    if (data) {
      setArticles(data);
    }

    setLoading(false);
  };

  const getTitle = () => {
    if (category === 'all') return 'Dernières actualités';
    return category;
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

        <h1 className="text-4xl font-bold text-gray-800 mb-8">{getTitle()}</h1>

        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Aucun article disponible dans cette rubrique.</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onClick={() => onArticleClick(article)}
                />
              ))}
            </div>

            {/* Espace publicitaire */}
            {articles.length > 6 && (
              <div className="my-12">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 text-center border-2 border-dashed border-blue-300">
                  <p className="text-gray-600 text-sm mb-2">Espace publicitaire</p>
                  <p className="text-2xl font-bold text-gray-800">728 x 90</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
