'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { WebsiteForm } from '../components/WebsiteForm';
import { WebsitePreview } from '../components/WebsitePreview';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { WebsiteSection, WebsiteIdea } from '../types';
import { websiteApi } from '../lib/api';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [websiteIdea, setWebsiteIdea] = useState<WebsiteIdea | null>(null);

  const handleSubmit = async (websiteIdeaText: string) => {
    setLoading(true);
    setError(null);
    
    try {
      // Generate sections from the API - now returns the full WebsiteIdea
      const websiteIdea = await websiteApi.generateSections({ websiteIdea: websiteIdeaText });
      console.log('Generated website idea:', websiteIdea);
      console.log('Website idea ID:', websiteIdea.id);
      setWebsiteIdea(websiteIdea);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex justify-end mb-4">
            <Link
              href="/ideas"
              className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Eye className="w-4 h-4 mr-2" />
              View All Ideas
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Website Idea Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Describe your website idea and we'll generate the perfect sections for you
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <WebsiteForm onSubmit={handleSubmit} disabled={loading} />
          
          {loading && (
            <div className="mt-8 text-center">
              <LoadingSpinner />
              <p className="mt-4 text-gray-600">Generating your website sections...</p>
            </div>
          )}
          
          {error && (
            <div className="mt-8">
              <ErrorMessage message={error} />
            </div>
          )}
          
          {websiteIdea && !loading && (
            <div className="mt-12">
              <WebsitePreview websiteIdea={websiteIdea} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 