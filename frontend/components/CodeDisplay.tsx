'use client';

import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

interface CodeDisplayProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeDisplay({ code, language = 'javascript', title }: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy code:', error);
      toast.error('Failed to copy code');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {title && <h3 className="text-sm font-medium">{title}</h3>}
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="ml-auto"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 mr-1" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-1" />
              Copy Code
            </>
          )}
        </Button>
      </div>
      <div className="relative">
        <pre className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm">
          <code className="language-${language}">{code}</code>
        </pre>
      </div>
    </div>
  );
}
