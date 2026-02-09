'use client';

import { Animation } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { AnimationPreview } from './AnimationPreview';
import { CodeDisplay } from './CodeDisplay';

interface AnimationDetailViewProps {
  open: boolean;
  onClose: () => void;
  animation: Animation | null;
  onEdit: (animation: Animation) => void;
  onDelete: (id: number) => void;
}

export function AnimationDetailView({
  open,
  onClose,
  animation,
  onEdit,
  onDelete,
}: AnimationDetailViewProps) {
  if (!animation) return null;

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${animation.name}"?`)) {
      onDelete(animation.id);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl">{animation.name}</DialogTitle>
              {animation.description && (
                <p className="text-muted-foreground mt-2">{animation.description}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(animation)}
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDelete}
              >
                <Trash2 className="h-4 w-4 mr-1 text-destructive" />
                Delete
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Metadata */}
          <div className="space-y-2">
            {animation.category && (
              <div>
                <span className="text-sm font-medium">Category: </span>
                <Badge variant="secondary">{animation.category}</Badge>
              </div>
            )}

            {animation.tags && animation.tags.length > 0 && (
              <div>
                <span className="text-sm font-medium">Tags: </span>
                <div className="inline-flex flex-wrap gap-1 mt-1">
                  {animation.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {animation.dependencies && animation.dependencies.length > 0 && (
              <div>
                <span className="text-sm font-medium">Dependencies: </span>
                <div className="inline-flex flex-wrap gap-1 mt-1">
                  {animation.dependencies.map((dep, index) => (
                    <Badge key={index} variant="secondary">
                      {dep}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Live Preview */}
          <AnimationPreview animation={animation} />

          {/* GSAP Code */}
          <CodeDisplay
            code={animation.gsap_code}
            language="javascript"
            title="GSAP Code"
          />

          {/* Preview HTML */}
          {animation.preview_html && (
            <CodeDisplay
              code={animation.preview_html}
              language="html"
              title="Preview HTML"
            />
          )}

          {/* Notes */}
          {animation.notes && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Notes</h3>
              <div className="bg-muted p-4 rounded-lg text-sm whitespace-pre-wrap">
                {animation.notes}
              </div>
            </div>
          )}

          {/* Timestamps */}
          <div className="text-xs text-muted-foreground space-y-1">
            <div>Created: {new Date(animation.created_at).toLocaleString()}</div>
            <div>Updated: {new Date(animation.updated_at).toLocaleString()}</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
