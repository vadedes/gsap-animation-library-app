/**
 * Application-wide constants.
 */

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const GSAP_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
export const GSAP_SCROLLTRIGGER_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
export const GSAP_FLIP_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Flip.min.js';
export const GSAP_DRAGGABLE_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Draggable.min.js';
export const GSAP_MOTIONPATH_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/MotionPathPlugin.min.js';
export const GSAP_TEXT_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/TextPlugin.min.js';
export const GSAP_SCROLLTO_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollToPlugin.min.js';

export const DEFAULT_PREVIEW_HTML = `<div class="box" style="width:100px;height:100px;background:#3b82f6;border-radius:8px;"></div>`;

export const GSAP_DEPENDENCIES = [
  'GSAP Core',
  'ScrollTrigger',
  'Flip',
  'Draggable',
  'MotionPathPlugin',
  'TextPlugin',
  'ScrollToPlugin',
] as const;

export const ANIMATION_CATEGORIES = [
  'Scroll',
  'Hover',
  'Page Load',
  'Click',
  'Mouse Move',
  'Layout',
  'Timeline',
  'Text',
  'SVG',
  'Other',
] as const;
