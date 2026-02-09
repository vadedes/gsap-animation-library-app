'use client';

import { Animation } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Copy, Edit, Trash2, Eye } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface AnimationCardProps {
  animation: Animation;
  onEdit: (animation: Animation) => void;
  onDelete: (id: number) => void;
  onView: (animation: Animation) => void;
}

export function AnimationCard({ animation, onEdit, onDelete, onView }: AnimationCardProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(animation.gsap_code);
      toast.success('Code copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy code:', error);
      toast.error('Failed to copy code');
    }
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${animation.name}"?`)) {
      onDelete(animation.id);
    }
  };

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{animation.name}</CardTitle>
            {animation.description && (
              <CardDescription className="mt-1 line-clamp-2">
                {animation.description}
              </CardDescription>
            )}
          </div>
        </div>
        {animation.category && (
          <Badge variant="secondary" className="w-fit mt-2">
            {animation.category}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="flex-1">
        {animation.tags && animation.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {animation.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between gap-2">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onView(animation)}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
          >
            <Copy className="h-4 w-4 mr-1" />
            Copy
          </Button>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(animation)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
