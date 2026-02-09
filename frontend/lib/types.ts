/**
 * TypeScript interfaces for the GSAP Animation Library.
 * These match the backend Pydantic schemas.
 */

export interface Animation {
  id: number;
  name: string;
  description: string | null;
  gsap_code: string;
  preview_html: string | null;
  dependencies: string[];
  category: string | null;
  tags: string[];
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AnimationCreate {
  name: string;
  description?: string | null;
  gsap_code: string;
  preview_html?: string | null;
  dependencies?: string[];
  category?: string | null;
  tags?: string[];
  notes?: string | null;
}

export interface AnimationUpdate {
  name?: string;
  description?: string | null;
  gsap_code?: string;
  preview_html?: string | null;
  dependencies?: string[];
  category?: string | null;
  tags?: string[];
  notes?: string | null;
}

export interface SearchParams {
  skip?: number;
  limit?: number;
  search?: string;
  category?: string;
  tags?: string;
}
