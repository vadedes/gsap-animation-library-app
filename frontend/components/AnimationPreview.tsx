'use client';

import { useEffect, useRef, useState } from 'react';
import { Animation } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import {
  GSAP_CDN_URL,
  GSAP_SCROLLTRIGGER_CDN_URL,
  GSAP_FLIP_CDN_URL,
  GSAP_DRAGGABLE_CDN_URL,
  GSAP_MOTIONPATH_CDN_URL,
  GSAP_TEXT_CDN_URL,
  GSAP_SCROLLTO_CDN_URL,
} from '@/lib/constants';

interface AnimationPreviewProps {
  animation: Animation;
}

export function AnimationPreview({ animation }: AnimationPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [key, setKey] = useState(0);

  const handleReplay = () => {
    setKey((prev) => prev + 1);
  };

  useEffect(() => {
    if (!iframeRef.current) return;

    const iframe = iframeRef.current;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;

    if (!iframeDoc) return;

    // Map dependencies to their CDN URLs
    const pluginMap: Record<string, string> = {
      'ScrollTrigger': GSAP_SCROLLTRIGGER_CDN_URL,
      'Flip': GSAP_FLIP_CDN_URL,
      'Draggable': GSAP_DRAGGABLE_CDN_URL,
      'MotionPathPlugin': GSAP_MOTIONPATH_CDN_URL,
      'TextPlugin': GSAP_TEXT_CDN_URL,
      'ScrollToPlugin': GSAP_SCROLLTO_CDN_URL,
    };

    // Generate script tags for required plugins
    const pluginScripts = animation.dependencies
      .map((dep) => {
        const url = pluginMap[dep];
        return url ? `<script src="${url}"></script>` : '';
      })
      .filter(Boolean)
      .join('\n          ');

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              width: 100%;
              height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f8fafc;
              font-family: system-ui, -apple-system, sans-serif;
              overflow-x: hidden;
            }
            .preview-container {
              width: 100%;
              height: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 20px;
            }
          </style>
        </head>
        <body>
          <div class="preview-container">
            ${animation.preview_html || '<div class="box" style="width:100px;height:100px;background:#3b82f6;border-radius:8px;"></div>'}
          </div>
          <script src="${GSAP_CDN_URL}"></script>
          ${pluginScripts}
          <script>
            try {
              ${animation.gsap_code}
            } catch (error) {
              console.error('Animation error:', error);
              document.body.innerHTML = '<div style="color: red; padding: 20px;">Animation Error: ' + error.message + '</div>';
            }
          </script>
        </body>
      </html>
    `;

    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();
  }, [animation, key]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Live Preview</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReplay}
        >
          <RotateCcw className="h-4 w-4 mr-1" />
          Replay
        </Button>
      </div>
      <div className="border rounded-lg overflow-hidden bg-slate-50">
        <iframe
          key={key}
          ref={iframeRef}
          className="w-full h-[500px]"
          sandbox="allow-scripts allow-same-origin"
          title="Animation Preview"
        />
      </div>
    </div>
  );
}
