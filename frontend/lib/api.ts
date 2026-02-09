/**
 * API client functions for communicating with the FastAPI backend.
 */

import { Animation, AnimationCreate, AnimationUpdate, SearchParams } from './types';
import { API_BASE_URL } from './constants';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Fetch wrapper with error handling.
 */
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.detail || `Request failed with status ${response.status}`,
        response.status,
        errorData
      );
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null as T;
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      error instanceof Error ? error.message : 'Network request failed',
      0
    );
  }
}

/**
 * Fetch all animations with optional filters.
 */
export async function getAnimations(
  params?: SearchParams
): Promise<Animation[]> {
  const queryParams = new URLSearchParams();

  if (params?.skip !== undefined) {
    queryParams.append('skip', params.skip.toString());
  }
  if (params?.limit !== undefined) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params?.search) {
    queryParams.append('search', params.search);
  }
  if (params?.category) {
    queryParams.append('category', params.category);
  }
  if (params?.tags) {
    queryParams.append('tags', params.tags);
  }

  const query = queryParams.toString();
  const endpoint = query ? `/animations?${query}` : '/animations';

  return fetchApi<Animation[]>(endpoint);
}

/**
 * Fetch a single animation by ID.
 */
export async function getAnimation(id: number): Promise<Animation> {
  return fetchApi<Animation>(`/animations/${id}`);
}

/**
 * Create a new animation.
 */
export async function createAnimation(
  animation: AnimationCreate
): Promise<Animation> {
  return fetchApi<Animation>('/animations', {
    method: 'POST',
    body: JSON.stringify(animation),
  });
}

/**
 * Update an existing animation.
 */
export async function updateAnimation(
  id: number,
  animation: AnimationUpdate
): Promise<Animation> {
  return fetchApi<Animation>(`/animations/${id}`, {
    method: 'PUT',
    body: JSON.stringify(animation),
  });
}

/**
 * Delete an animation by ID.
 */
export async function deleteAnimation(id: number): Promise<void> {
  return fetchApi<void>(`/animations/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Fetch all unique categories.
 */
export async function getCategories(): Promise<string[]> {
  const response = await fetchApi<{ categories: string[] }>(
    '/animations/meta/categories'
  );
  return response.categories;
}

/**
 * Fetch all unique tags.
 */
export async function getTags(): Promise<string[]> {
  const response = await fetchApi<{ tags: string[] }>(
    '/animations/meta/tags'
  );
  return response.tags;
}

export { ApiError };
