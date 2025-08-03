'use client';

import { WebsiteIdea } from '../types';
import { Eye, Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface WebsitePreviewProps {
  websiteIdea: WebsiteIdea;
}

export function WebsitePreview({ websiteIdea }: WebsitePreviewProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = async (text: string, sectionId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(sectionId);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center mb-6">
        <Eye className="w-8 h-8 text-green-500 mr-3" />
        <h2 className="text-2xl font-semibold text-gray-900">
          Generated Website Sections
        </h2>
      </div>

      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium text-gray-900 mb-2">Website Idea:</h3>
        <p className="text-gray-700 italic">"{websiteIdea.title}"</p>
      </div>

      <div className="space-y-6">
        {websiteIdea.sections.map((section) => (
          <div
            key={section.id}
            className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {section.order}
                </span>
                {section.name}
              </h3>
              <button
                onClick={() => copyToClipboard(section.content, section.id)}
                className="flex items-center text-gray-500 hover:text-blue-600 transition-colors"
                title="Copy section content"
              >
                {copiedSection === section.id ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {section.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-green-50 rounded-lg">
        <h3 className="font-medium text-green-900 mb-2">🎉 Your website sections are ready!</h3>
        <p className="text-sm text-green-800 mb-4">
          You can copy each section's content and use it as a starting point for your website development.
          Each section is designed to work together to create a cohesive user experience.
        </p>
        <div className="flex gap-3">
          <Link
            href={`/ideas/${websiteIdea.id}`}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            onClick={() => console.log('Navigating to idea ID:', websiteIdea.id)}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View Full Details
          </Link>
          <Link
            href="/ideas"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            <Eye className="w-4 h-4 mr-2" />
            View All Ideas
          </Link>
        </div>
      </div>
    </div>
  );
} 