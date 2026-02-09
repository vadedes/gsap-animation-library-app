'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import { AnimationCard } from '@/components/AnimationCard';
import { SearchFilters } from '@/components/SearchFilters';
import { AnimationEditor } from '@/components/AnimationEditor';
import { AnimationDetailView } from '@/components/AnimationDetailView';
import { useAnimations } from '@/hooks/useAnimations';
import { Animation, AnimationCreate, AnimationUpdate } from '@/lib/types';
import * as api from '@/lib/api';

export default function Home() {
  const { animations, isLoading, createAnimation, updateAnimation, deleteAnimation } = useAnimations();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  const [editorOpen, setEditorOpen] = useState(false);
  const [detailViewOpen, setDetailViewOpen] = useState(false);
  const [selectedAnimation, setSelectedAnimation] = useState<Animation | null>(null);
  const [editorMode, setEditorMode] = useState<'create' | 'edit'>('create');

  // Fetch categories and tags
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [cats, tags] = await Promise.all([
          api.getCategories(),
          api.getTags(),
        ]);
        setAvailableCategories(cats);
        setAvailableTags(tags);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      }
    };
    fetchMetadata();
  }, [animations]);

  // Filter animations client-side
  const filteredAnimations = useMemo(() => {
    return animations.filter((animation) => {
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase();
        const matchesName = animation.name.toLowerCase().includes(searchLower);
        const matchesDescription = animation.description?.toLowerCase().includes(searchLower);
        if (!matchesName && !matchesDescription) return false;
      }

      // Category filter
      if (category !== 'all' && animation.category !== category) {
        return false;
      }

      // Tags filter
      if (selectedTags.length > 0) {
        const hasAllTags = selectedTags.every((tag) =>
          animation.tags?.includes(tag)
        );
        if (!hasAllTags) return false;
      }

      return true;
    });
  }, [animations, search, category, selectedTags]);

  const handleCreateNew = () => {
    setSelectedAnimation(null);
    setEditorMode('create');
    setEditorOpen(true);
  };

  const handleEdit = (animation: Animation) => {
    setSelectedAnimation(animation);
    setEditorMode('edit');
    setEditorOpen(true);
    setDetailViewOpen(false);
  };

  const handleView = (animation: Animation) => {
    setSelectedAnimation(animation);
    setDetailViewOpen(true);
  };

  const handleSave = async (animationData: AnimationCreate | AnimationUpdate) => {
    if (editorMode === 'create') {
      await createAnimation(animationData as AnimationCreate);
    } else if (selectedAnimation) {
      await updateAnimation(selectedAnimation.id, animationData as AnimationUpdate);
    }
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">GSAP Animation Library</h1>
              <p className="text-sm text-muted-foreground">
                Your personal collection of Webflow animations
              </p>
            </div>
            <Button onClick={handleCreateNew}>
              <Plus className="h-4 w-4 mr-1" />
              New Animation
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search & Filters */}
        <div className="mb-8">
          <SearchFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
            availableCategories={availableCategories}
            availableTags={availableTags}
          />
        </div>

        {/* Animation Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading animations...</p>
          </div>
        ) : filteredAnimations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {animations.length === 0
                ? 'No animations yet. Create your first one!'
                : 'No animations match your filters.'}
            </p>
            {animations.length === 0 && (
              <Button onClick={handleCreateNew}>
                <Plus className="h-4 w-4 mr-1" />
                Create First Animation
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {filteredAnimations.length} of {animations.length} animations
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAnimations.map((animation) => (
                <AnimationCard
                  key={animation.id}
                  animation={animation}
                  onEdit={handleEdit}
                  onDelete={deleteAnimation}
                  onView={handleView}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      <AnimationEditor
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        onSave={handleSave}
        animation={selectedAnimation}
        mode={editorMode}
      />

      <AnimationDetailView
        open={detailViewOpen}
        onClose={() => setDetailViewOpen(false)}
        animation={selectedAnimation}
        onEdit={handleEdit}
        onDelete={deleteAnimation}
      />
    </div>
  );
}
