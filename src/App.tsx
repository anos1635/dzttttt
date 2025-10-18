import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ArticleDetail from './pages/ArticleDetail';
import VideoDetail from './pages/VideoDetail';
import AdminDashboard from './pages/AdminDashboard';
import CategoryPage from './pages/CategoryPage';
import VideosPage from './pages/VideosPage';
import { Article, Video, Category } from './lib/supabase';

type Page = 'home' | 'dernieres-news' | 'telecom' | 'ia' | 'mobile' | 'autres' | 'videos' | 'article' | 'video' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

 const handleNavigate = (page: string) => {
  if (page === 'admin') {
    setCurrentPage('admin');
    return;
  }

  const categoryMap: Record<string, Category | 'all'> = {
    'dernieres-news': 'all',
    'telecom': 'Télécom',
    'ia': 'Intelligence Artificielle',
    'mobile': 'Mobile et Smartphone',
    'autres': 'Autres'
  };

  if (categoryMap[page]) {
    setSelectedCategory(categoryMap[page]);
  }

  setCurrentPage(page as Page);
  setSelectedArticle(null);
  setSelectedVideo(null);
};


  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    setCurrentPage('article');
  };

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setCurrentPage('video');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedArticle(null);
    setSelectedVideo(null);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        {currentPage !== 'admin' && (
          <Header onNavigate={handleNavigate} currentPage={currentPage} />
        )}

        <main className="flex-1">
          {currentPage === 'admin' && (
            <AdminDashboard onBack={handleBackToHome} />
          )}

          {currentPage === 'home' && (
            <HomePage
              onArticleClick={handleArticleClick}
              onVideoClick={handleVideoClick}
            />
          )}

          {currentPage === 'article' && selectedArticle && (
            <ArticleDetail
              article={selectedArticle}
              onBack={handleBackToHome}
            />
          )}

          {currentPage === 'video' && selectedVideo && (
            <VideoDetail
              video={selectedVideo}
              onBack={handleBackToHome}
            />
          )}

          {(currentPage === 'dernieres-news' || currentPage === 'telecom' || currentPage === 'ia' || currentPage === 'mobile' || currentPage === 'autres') && (
            <CategoryPage
              category={selectedCategory}
              onArticleClick={handleArticleClick}
              onBack={handleBackToHome}
            />
          )}

          {currentPage === 'videos' && (
            <VideosPage
              onVideoClick={handleVideoClick}
              onBack={handleBackToHome}
            />
          )}
        </main>

        {currentPage !== 'admin' && <Footer />}
      </div>
    </AuthProvider>
  );
}

export default App;
