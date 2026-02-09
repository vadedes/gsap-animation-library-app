'use client';

import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  availableCategories: string[];
  availableTags: string[];
}

export function SearchFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  selectedTags,
  onTagToggle,
  availableCategories,
  availableTags,
}: SearchFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search animations..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium whitespace-nowrap">Category:</span>
        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {availableCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {category !== 'all' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCategoryChange('all')}
          >
            Clear
          </Button>
        )}
      </div>

      {/* Tag Filters */}
      {availableTags.length > 0 && (
        <div>
          <span className="text-sm font-medium">Tags:</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {availableTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                className="cursor-pointer hover:opacity-80"
                onClick={() => onTagToggle(tag)}
              >
                {tag}
                {selectedTags.includes(tag) && (
                  <X className="ml-1 h-3 w-3" />
                )}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Active Filters Summary */}
      {(search || category !== 'all' || selectedTags.length > 0) && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Active filters:</span>
          {search && <Badge variant="secondary">Search: {search}</Badge>}
          {category !== 'all' && (
            <Badge variant="secondary">Category: {category}</Badge>
          )}
          {selectedTags.length > 0 && (
            <Badge variant="secondary">Tags: {selectedTags.length}</Badge>
          )}
        </div>
      )}
    </div>
  );
}
