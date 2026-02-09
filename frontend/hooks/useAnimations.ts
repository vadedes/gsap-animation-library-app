'use client';

import { useState, useEffect, useCallback } from 'react';
import { Animation, AnimationCreate, AnimationUpdate, SearchParams } from '@/lib/types';
import * as api from '@/lib/api';
import { toast } from 'react-hot-toast';

export function useAnimations() {
  const [animations, setAnimations] = useState<Animation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams, setSearchParams] = useState<SearchParams>({});

  const fetchAnimations = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.getAnimations(searchParams);
      setAnimations(data);
    } catch (error) {
      console.error('Failed to fetch animations:', error);
      toast.error('Failed to load animations');
    } finally {
      setIsLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchAnimations();
  }, [fetchAnimations]);

  const createAnimation = async (animation: AnimationCreate) => {
    try {
      const newAnimation = await api.createAnimation(animation);
      setAnimations((prev) => [newAnimation, ...prev]);
      toast.success('Animation created successfully!');
      return newAnimation;
    } catch (error) {
      console.error('Failed to create animation:', error);
      toast.error('Failed to create animation');
      throw error;
    }
  };

  const updateAnimation = async (id: number, animation: AnimationUpdate) => {
    try {
      const updatedAnimation = await api.updateAnimation(id, animation);
      setAnimations((prev) =>
        prev.map((a) => (a.id === id ? updatedAnimation : a))
      );
      toast.success('Animation updated successfully!');
      return updatedAnimation;
    } catch (error) {
      console.error('Failed to update animation:', error);
      toast.error('Failed to update animation');
      throw error;
    }
  };

  const deleteAnimation = async (id: number) => {
    try {
      await api.deleteAnimation(id);
      setAnimations((prev) => prev.filter((a) => a.id !== id));
      toast.success('Animation deleted successfully!');
    } catch (error) {
      console.error('Failed to delete animation:', error);
      toast.error('Failed to delete animation');
      throw error;
    }
  };

  const updateSearchParams = (params: Partial<SearchParams>) => {
    setSearchParams((prev) => ({ ...prev, ...params }));
  };

  return {
    animations,
    isLoading,
    searchParams,
    updateSearchParams,
    createAnimation,
    updateAnimation,
    deleteAnimation,
    refetch: fetchAnimations,
  };
}
