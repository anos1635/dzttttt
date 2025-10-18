import { useState } from 'react';
import { Key, Menu, X } from 'lucide-react';
import LoginModal from './LoginModal';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const rubriques = [
    { label: 'Dernières news', page: 'dernieres-news' },
    { label: 'Telecom', page: 'telecom' },
    { label: 'IA', page: 'ia' },
    { label: 'Mobile', page: 'mobile' },
    { label: 'Autres', page: 'autres' },
    { label: 'Vidéos', page: 'videos' },
  ];

  return (
    <>
      {/* Header fixe */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#2D1030] text-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <img
              src="https://ik.imagekit.io/wvlb7dccz/6a1f6333-74c9-4bad-b188-3929ff3a6402.png?updatedAt=1760748287648"
              alt="DzTic"
              className="h-14 w-auto"
            />
          </div>

          {/* Menu desktop */}
          <nav className="hidden md:flex items-center font-medium space-x-9">
            {rubriques.map((r) => (
              <button
                key={r.page}
                onClick={() => onNavigate(r.page)}
                className={`hover:text-[#2785B2] transition ${
                  currentPage === r.page ? 'text-[#2785B2]' : ''
                }`}
              >
                {r.label}
              </button>
            ))}
          </nav>

          {/* Icônes droit */}
          <div className="flex items-center gap-4">
            {/* Menu mobile */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Admin login */}
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-[#2785B2] hover:bg-[#1b6f8f] p-2 rounded-full transition"
              title="Connexion Admin"
            >
              <Key size={20} />
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#2D1030] px-6 py-4 space-y-4">
            {rubriques.map((r) => (
              <button
                key={r.page}
                onClick={() => {
                  onNavigate(r.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left hover:text-[#2785B2] transition ${
                  currentPage === r.page ? 'text-[#2785B2]' : ''
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Modale de connexion admin */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setShowLoginModal(false);
            onNavigate('admin');
          }}
        />
      )}
    </>
  );
}
