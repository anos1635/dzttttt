import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://humkzwkesjizriiboetj.supabase.co';
const supabaseAnonKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1bWt6d2tlc2ppenJpaWJvZXRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MjE4MzEsImV4cCI6MjA3NjI5NzgzMX0.Pf-jIS-ilpC9ZyH_0DggKo3p2Dlux1O6mTgszTUIFl8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Article {
  id: string;
  title: string;
  slug: string;
  author: string;
  category: string;
  summary: string;
  main_image: string | null;
  gallery: string[];
  video_embed: string | null;
  content: string;
  published_at: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail_image: string;
  video_link: string;
  description: string;
  published_at: string;
  created_at: string;
}

export const CATEGORIES = [
  'Télécom',
  'Intelligence Artificielle',
  'Cybersécurité',
  'Mobile et Smartphone',
  'Autres'
] as const;

export type Category = typeof CATEGORIES[number];
