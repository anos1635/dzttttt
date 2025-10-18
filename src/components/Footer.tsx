import { Facebook, Linkedin, Instagram, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <div className="bg-white text-blue-900 px-3 py-1 rounded font-bold text-xl inline-block mb-4">
              DzTIC
            </div>
            <p className="text-gray-400 text-sm">
              Votre source digitale fiable pour les dernières actualités technologiques d'Algérie et d'ailleurs.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">À propos de nous</h3>
            <p className="text-gray-400 text-sm">
              DzTIC est une plateforme d'actualités qui vous informe sur tout ce qui concerne la technologie, l'intelligence artificielle, la cybersécurité, et les télécommunications en Algérie et dans le monde.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contactez-nous</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} DzTIC. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
