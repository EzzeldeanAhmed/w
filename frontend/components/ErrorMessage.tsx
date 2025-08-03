import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center">
        <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
        <h3 className="text-sm font-medium text-red-800">Error</h3>
      </div>
      <p className="mt-2 text-sm text-red-700">{message}</p>
    </div>
  );
} 