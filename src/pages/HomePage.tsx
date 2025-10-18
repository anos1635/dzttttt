import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { supabase, Article, Video, CATEGORIES } from "../lib/supabase";
import VideoCard from "../components/VideoCard";

interface HomePageProps {
  onArticleClick: (article: Article) => void;
  onVideoClick: (video: Video) => void;
}

export default function HomePage({ onArticleClick, onVideoClick }: HomePageProps) {
  const [topArticles, setTopArticles] = useState<Article[]>([]);
  const [popularArticles, setPopularArticles] = useState<Article[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [categoryArticles, setCategoryArticles] = useState<Record<string, Article[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);

    const { data: articlesData } = await supabase
      .from("articles")
      .select("*")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .limit(50);

    const { data: videosData } = await supabase
      .from("videos")
      .select("*")
      .order("published_at", { ascending: false })
      .limit(4);

    if (articlesData) {
      setTopArticles(articlesData.slice(0, 5));
      setPopularArticles(articlesData.slice(5, 12));

      const grouped: Record<string, Article[]> = {};
      CATEGORIES.forEach((cat) => {
        grouped[cat] = articlesData.filter(a => a.category === cat).slice(0, 3);
      });
      setCategoryArticles(grouped);
    }

    if (videosData) {
      setVideos(videosData);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* SECTION TOP HEADLINES */}
      <section className="bg-[#2785B2] text-white py-16 mt-10">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 grid md:grid-cols-2 gap-4">
            {topArticles[0] && (
              <div
                className="md:row-span-2 relative rounded-xl overflow-hidden shadow-lg cursor-pointer transform transition hover:scale-[1.02]"
                onClick={() => onArticleClick(topArticles[0])}
              >
                <img
                  src={topArticles[0].main_image}
                  alt={topArticles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                  <span className="text-sm text-gray-200">{topArticles[0].category}</span>
                  <h3 className="text-lg font-bold leading-snug">{topArticles[0].title}</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {new Date(topArticles[0].created_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
            )}

            {topArticles.slice(1, 3).map((article) => (
              <div
                key={article.id}
                className="relative rounded-xl overflow-hidden shadow-md cursor-pointer hover:scale-[1.03] transition"
                onClick={() => onArticleClick(article)}
              >
                <img
                  src={article.main_image}
                  alt={article.title}
                  className="w-full h-40 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-3">
                  <span className="text-xs text-gray-300">{article.category}</span>
                  <h3 className="text-sm font-semibold leading-tight">{article.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(article.created_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-xl font-bold mb-4">Top Headlines</h2>
            <ul className="space-y-3 text-sm">
              {popularArticles.slice(0, 6).map((article) => (
                <li
                  key={article.id}
                  className="hover:underline hover:text-blue-100 cursor-pointer transition"
                  onClick={() => onArticleClick(article)}
                >
                  • {article.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ESPACE PUBLICITAIRE 728x90 */}
      <div className="container mx-auto px-4 py-8">
        <div className="w-full bg-gray-200 text-center text-gray-600 text-sm py-6 rounded-md border border-dashed border-gray-400">
          Espace publicitaire - 728x90
        </div>
      </div>

      {/* DERNIÈRES ACTUALITÉS */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Colonne principale : articles */}
          <div className="flex-1 space-y-6">
            {topArticles.map((article) => (
              <div
                key={article.id}
                className="flex gap-4 cursor-pointer border-b pb-4 hover:bg-gray-100 rounded-lg transition"
                onClick={() => onArticleClick(article)}
              >
                <img
                  src={article.main_image}
                  alt={article.title}
                  className="w-32 h-20 object-cover rounded-md"
                />
                <div>
                  <span className="text-sm text-blue-600 font-semibold mb-1 block">
                    {article.category}
                  </span>
                  <h3 className="text-md font-bold text-gray-800 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(article.created_at).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Colonne droite : 2 pubs + populaires */}
          <div className="flex flex-col gap-6 w-full lg:w-[300px]">
            {/* Espace publicitaire 1 */}
            <div className="w-[300px] h-[300px] bg-gray-200 text-center text-gray-600 text-sm py-6 rounded-md border border-dashed border-gray-400">
              Espace publicitaire - 300x300
            </div>

            {/* Headlines les plus populaires */}
            <div className="w-full bg-[#E9F3FB] rounded-xl p-6">
              <h3 className="text-lg font-bold text-[#2785B2] mb-4">
                Headlines les plus populaires
              </h3>
              <ul className="list-disc list-inside text-sm space-y-3 text-blue-700">
                {popularArticles.slice(0, 7).map((article) => (
                  <li
                    key={article.id}
                    className="hover:underline cursor-pointer"
                    onClick={() => onArticleClick(article)}
                  >
                    {article.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Espace publicitaire 2 */}
            <div className="w-[300px] h-[300px] bg-gray-200 text-center text-gray-600 text-sm py-6 rounded-md border border-dashed border-gray-400">
              Espace publicitaire - 300x300
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS PAR CATÉGORIE (Carrousel horizontal) */}
      {CATEGORIES.map((category, index) => {
        const articles = categoryArticles[category];
        if (!articles || articles.length === 0) return null;

        return (
          <div key={category}>
            <section className="container mx-auto px-4 py-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{category}</h2>
                <button className="flex items-center gap-2 text-white bg-[#2785B2] hover:bg-[#1b6f8f] px-4 py-2 rounded-full transition">
                  Voir Plus <ChevronRight size={20} />
                </button>
              </div>

              {/* Carrousel horizontal */}
              <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="min-w-[250px] max-w-[250px] rounded-xl overflow-hidden shadow-md cursor-pointer hover:scale-[1.03] transition flex-shrink-0"
                    onClick={() => onArticleClick(article)}
                  >
                    <img
                      src={article.main_image}
                      alt={article.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="bg-white p-4">
                      <span className="text-xs text-blue-600 font-semibold">
                        {article.category}
                      </span>
                      <h3 className="text-md font-bold mt-1 text-gray-800">{article.title}</h3>
                      <p className="text-sm text-gray-500 mt-2">
                        {new Date(article.created_at).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Espace publicitaire entre catégories */}
            {index < CATEGORIES.length - 1 && (
              <div className="container mx-auto px-4 py-8">
                <div className="w-full bg-gray-200 text-center text-gray-600 text-sm py-6 rounded-md border border-dashed border-gray-400">
                  Espace publicitaire - Responsive
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* SECTION VIDEOS */}
      {videos.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Vidéos</h2>
            <button className="flex items-center gap-2 text-white bg-[#2785B2] hover:bg-[#1b6f8f] px-4 py-2 rounded-full transition">
              Voir Plus <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onClick={() => onVideoClick(video)}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
