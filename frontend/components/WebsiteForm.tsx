'use client';

import { useState } from 'react';
import { Lightbulb, Send } from 'lucide-react';

interface WebsiteFormProps {
  onSubmit: (websiteIdea: string) => void;
  disabled?: boolean;
}

export function WebsiteForm({ onSubmit, disabled = false }: WebsiteFormProps) {
  const [websiteIdea, setWebsiteIdea] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (websiteIdea.trim() && !disabled) {
      onSubmit(websiteIdea.trim());
      setWebsiteIdea('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center mb-6">
        <Lightbulb className="w-8 h-8 text-yellow-500 mr-3" />
        <h2 className="text-2xl font-semibold text-gray-900">
          Describe Your Website Idea
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="websiteIdea" className="block text-sm font-medium text-gray-700 mb-2">
            What kind of website do you want to build?
          </label>
          <textarea
            id="websiteIdea"
            value={websiteIdea}
            onChange={(e) => setWebsiteIdea(e.target.value)}
            placeholder="e.g., Landing page for a bakery, Portfolio for a photographer, E-commerce site for handmade jewelry..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900 bg-white placeholder-gray-500"
            rows={4}
            disabled={disabled}
            required
          />
          <p className="mt-2 text-sm text-gray-500">
            Be as specific as possible to get better results
          </p>
        </div>
        
        <button
          type="submit"
          disabled={disabled || !websiteIdea.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {disabled ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Generating...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Generate Website Sections
            </>
          )}
        </button>
      </form>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">💡 Tips for better results:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Include the type of business or purpose</li>
          <li>• Mention your target audience</li>
          <li>• Specify any special features you need</li>
          <li>• Be descriptive about the style or tone</li>
        </ul>
      </div>
    </div>
  );
} 