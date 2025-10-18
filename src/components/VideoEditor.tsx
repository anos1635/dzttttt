import { useState, useEffect } from 'react';
import { supabase, Video } from '../lib/supabase';
import { Save, X } from 'lucide-react';

interface VideoEditorProps {
  video: Video | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function VideoEditor({ video, onSave, onCancel }: VideoEditorProps) {
  const [formData, setFormData] = useState({
    title: '',
    thumbnail_image: '',
    video_link: '',
    description: '',
    published_at: new Date().toISOString().slice(0, 16)
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (video) {
      setFormData({
        title: video.title,
        thumbnail_image: video.thumbnail_image,
        video_link: video.video_link,
        description: video.description,
        published_at: new Date(video.published_at).toISOString().slice(0, 16)
      });
    }
  }, [video]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    if (video) {
      const { error } = await supabase
        .from('videos')
        .update(formData)
        .eq('id', video.id);

      if (!error) onSave();
    } else {
      const { error } = await supabase
        .from('videos')
        .insert([formData]);

      if (!error) onSave();
    }

    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {video ? 'Modifier la vidéo' : 'Nouvelle vidéo'}
            </h2>
            <button
              onClick={onCancel}
              className="text-gray-600 hover:text-gray-800"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Titre *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image miniature (URL) *
              </label>
              <input
                type="url"
                value={formData.thumbnail_image}
                onChange={(e) => setFormData({ ...formData, thumbnail_image: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/thumbnail.jpg"
                required
              />
              {formData.thumbnail_image && (
                <img
                  src={formData.thumbnail_image}
                  alt="Preview"
                  className="mt-2 w-full h-48 object-cover rounded"
                />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Lien vidéo YouTube (embed) *
              </label>
              <input
                type="url"
                value={formData.video_link}
                onChange={(e) => setFormData({ ...formData, video_link: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.youtube.com/embed/..."
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Format: https://www.youtube.com/embed/VIDEO_ID
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de publication
              </label>
              <input
                type="datetime-local"
                value={formData.published_at}
                onChange={(e) => setFormData({ ...formData, published_at: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
              >
                <Save size={18} />
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-3 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
