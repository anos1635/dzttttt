import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Article, Video } from '../lib/supabase';
import { Plus, Edit, Trash2, LogOut, Video as VideoIcon, FileText } from 'lucide-react';
import ArticleEditor from '../components/ArticleEditor';
import VideoEditor from '../components/VideoEditor';

interface AdminDashboardProps {
  onBack: () => void;
}

export default function AdminDashboard({ onBack }: AdminDashboardProps) {
  const { user, isAdmin, signOut } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeTab, setActiveTab] = useState<'articles' | 'videos'>('articles');
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [creatingArticle, setCreatingArticle] = useState(false);
  const [creatingVideo, setCreatingVideo] = useState(false);



  const loadContent = async () => {
    const { data: articlesData } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: videosData } = await supabase
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (articlesData) setArticles(articlesData);
    if (videosData) setVideos(videosData);
  };

  const handleDeleteArticle = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) return;

    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (!error) {
      setArticles(articles.filter(a => a.id !== id));
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette vidéo ?')) return;

    const { error } = await supabase.from('videos').delete().eq('id', id);
    if (!error) {
      setVideos(videos.filter(v => v.id !== id));
    }
  };

  const handleSignOut = async () => {
    await signOut();
    onBack();
  };

  // ✅ Éditeurs
  if (editingArticle || creatingArticle) {
    return (
      <ArticleEditor
        article={editingArticle}
        onSave={() => {
          setEditingArticle(null);
          setCreatingArticle(false);
          loadContent();
        }}
        onCancel={() => {
          setEditingArticle(null);
          setCreatingArticle(false);
        }}
      />
    );
  }

  if (editingVideo || creatingVideo) {
    return (
      <VideoEditor
        video={editingVideo}
        onSave={() => {
          setEditingVideo(null);
          setCreatingVideo(false);
          loadContent();
        }}
        onCancel={() => {
          setEditingVideo(null);
          setCreatingVideo(false);
        }}
      />
    );
  }

  // ✅ Interface principale
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header admin */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#2785B2]">Administration DzTIC</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">{user?.email}</span>
            <button
              onClick={onBack}
              className="px-4 py-2 text-gray-600 hover:text-[#2785B2] transition"
            >
              Retour au site
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow">
          <div className="border-b flex">
            <button
              onClick={() => setActiveTab('articles')}
              className={`flex items-center gap-2 px-6 py-4 font-semibold ${
                activeTab === 'articles'
                  ? 'border-b-2 border-[#2785B2] text-[#2785B2]'
                  : 'text-gray-600'
              }`}
            >
              <FileText size={20} />
              Articles ({articles.length})
            </button>

            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center gap-2 px-6 py-4 font-semibold ${
                activeTab === 'videos'
                  ? 'border-b-2 border-[#2785B2] text-[#2785B2]'
                  : 'text-gray-600'
              }`}
            >
              <VideoIcon size={20} />
              Vidéos ({videos.length})
            </button>
          </div>

          <div className="p-6">
            {/* ARTICLES */}
            {activeTab === 'articles' && (
              <>
                <button
                  onClick={() => setCreatingArticle(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#2785B2] text-white rounded hover:bg-[#2E9CCC] transition mb-6"
                >
                  <Plus size={20} />
                  Nouvel Article
                </button>

                <div className="space-y-4">
                  {articles.map((article) => (
                    <div key={article.id} className="flex items-center justify-between p-4 border rounded hover:bg-gray-50">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{article.title}</h3>
                        <div className="text-sm text-gray-600 mt-1">
                          {article.category} • {new Date(article.published_at).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingArticle(article)}
                          className="p-2 text-[#2785B2] hover:bg-[#E7F7FC] rounded"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteArticle(article.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* VIDEOS */}
            {activeTab === 'videos' && (
              <>
                <button
                  onClick={() => setCreatingVideo(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#2785B2] text-white rounded hover:bg-[#2E9CCC] transition mb-6"
                >
                  <Plus size={20} />
                  Nouvelle Vidéo
                </button>

                <div className="space-y-4">
                  {videos.map((video) => (
                    <div key={video.id} className="flex items-center justify-between p-4 border rounded hover:bg-gray-50">
                      <div className="flex items-center gap-4 flex-1">
                        <img
                          src={video.thumbnail_image}
                          alt={video.title}
                          className="w-24 h-16 object-cover rounded"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-800">{video.title}</h3>
                          <div className="text-sm text-gray-600 mt-1">
                            {new Date(video.published_at).toLocaleDateString('fr-FR')}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingVideo(video)}
                          className="p-2 text-[#2785B2] hover:bg-[#E7F7FC] rounded"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(video.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
