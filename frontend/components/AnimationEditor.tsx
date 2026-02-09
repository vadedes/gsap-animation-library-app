'use client';

import { useState, useEffect } from 'react';
import { Animation, AnimationCreate, AnimationUpdate } from '@/lib/types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { ANIMATION_CATEGORIES, GSAP_DEPENDENCIES } from '@/lib/constants';
import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface AnimationEditorProps {
  open: boolean;
  onClose: () => void;
  onSave: (animation: AnimationCreate | AnimationUpdate) => Promise<void>;
  animation?: Animation | null;
  mode: 'create' | 'edit';
}

export function AnimationEditor({ open, onClose, onSave, animation, mode }: AnimationEditorProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [gsapCode, setGsapCode] = useState('');
  const [previewHtml, setPreviewHtml] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [dependencies, setDependencies] = useState<string[]>(['GSAP Core']);
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (animation && mode === 'edit') {
      setName(animation.name);
      setDescription(animation.description || '');
      setGsapCode(animation.gsap_code);
      setPreviewHtml(animation.preview_html || '');
      setCategory(animation.category || '');
      setTags(animation.tags || []);
      setDependencies(animation.dependencies || ['GSAP Core']);
      setNotes(animation.notes || '');
    } else {
      // Reset form for create mode
      setName('');
      setDescription('');
      setGsapCode('');
      setPreviewHtml('');
      setCategory('');
      setTags([]);
      setDependencies(['GSAP Core']);
      setNotes('');
    }
  }, [animation, mode, open]);

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleToggleDependency = (dep: string) => {
    if (dependencies.includes(dep)) {
      setDependencies(dependencies.filter((d) => d !== dep));
    } else {
      setDependencies([...dependencies, dep]);
    }
  };

  const handleSubmit = async () => {
    if (!name.trim() || !gsapCode.trim()) {
      alert('Please fill in required fields: Name and GSAP Code');
      return;
    }

    setIsSaving(true);

    try {
      const animationData: AnimationCreate | AnimationUpdate = {
        name: name.trim(),
        description: description.trim() || null,
        gsap_code: gsapCode.trim(),
        preview_html: previewHtml.trim() || null,
        dependencies,
        category: category || null,
        tags,
        notes: notes.trim() || null,
      };

      await onSave(animationData);
      onClose();
    } catch (error) {
      console.error('Failed to save animation:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Create New Animation' : 'Edit Animation'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'create'
              ? 'Add a new GSAP animation to your library'
              : 'Update the animation details'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Name <span className="text-destructive">*</span>
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Smooth Scroll Fade In"
              maxLength={200}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this animation does..."
              rows={3}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category (optional)" />
              </SelectTrigger>
              <SelectContent>
                {ANIMATION_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Tags</label>
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder="Add a tag and press Enter"
              />
              <Button type="button" onClick={handleAddTag} variant="secondary">
                Add
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="cursor-pointer">
                    {tag}
                    <X
                      className="ml-1 h-3 w-3"
                      onClick={() => handleRemoveTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Dependencies */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Dependencies</label>
            <div className="flex flex-wrap gap-2">
              {GSAP_DEPENDENCIES.map((dep) => (
                <Badge
                  key={dep}
                  variant={dependencies.includes(dep) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => handleToggleDependency(dep)}
                >
                  {dep}
                </Badge>
              ))}
            </div>
          </div>

          {/* GSAP Code */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              GSAP Code <span className="text-destructive">*</span>
            </label>
            <div className="border rounded-md overflow-hidden">
              <Editor
                height="200px"
                defaultLanguage="javascript"
                value={gsapCode}
                onChange={(value) => setGsapCode(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </div>

          {/* Preview HTML */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Preview HTML</label>
            <div className="border rounded-md overflow-hidden">
              <Editor
                height="150px"
                defaultLanguage="html"
                value={previewHtml}
                onChange={(value) => setPreviewHtml(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Notes</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Usage notes, compatibility info, etc."
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? 'Saving...' : mode === 'create' ? 'Create' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
