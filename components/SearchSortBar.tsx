import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Search, SlidersHorizontal, Download, ArrowUpDown } from 'lucide-react';

interface SearchSortBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedClass?: string;
  onClassChange?: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  showExport?: boolean;
  onExport?: () => void;
}

export default function SearchSortBar({
  searchQuery,
  onSearchChange,
  selectedClass,
  onClassChange,
  sortBy,
  onSortChange,
  showExport = true,
  onExport,
}: SearchSortBarProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search by name, admission number, or roll number..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 border-slate-300"
          />
        </div>

        {/* Class Filter */}
        {onClassChange && (
          <Select value={selectedClass} onValueChange={onClassChange}>
            <SelectTrigger className="w-full sm:w-[180px] border-slate-300">
              <SelectValue placeholder="All Classes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="1">Class 1</SelectItem>
              <SelectItem value="2">Class 2</SelectItem>
              <SelectItem value="3">Class 3</SelectItem>
              <SelectItem value="4">Class 4</SelectItem>
              <SelectItem value="5">Class 5</SelectItem>
              <SelectItem value="6">Class 6</SelectItem>
              <SelectItem value="7">Class 7</SelectItem>
              <SelectItem value="8">Class 8</SelectItem>
              <SelectItem value="9">Class 9</SelectItem>
              <SelectItem value="10">Class 10</SelectItem>
              <SelectItem value="11">Class 11</SelectItem>
              <SelectItem value="12">Class 12</SelectItem>
            </SelectContent>
          </Select>
        )}

        {/* Sort */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-full sm:w-[200px] border-slate-300">
            <ArrowUpDown className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            <SelectItem value="admNo">Admission Number</SelectItem>
            <SelectItem value="rollNo">Roll Number</SelectItem>
            <SelectItem value="class">Class</SelectItem>
            <SelectItem value="status">Status</SelectItem>
          </SelectContent>
        </Select>

        {/* Export */}
        {showExport && (
          <Button variant="outline" onClick={onExport} className="gap-2 border-slate-300">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        )}
      </div>
    </div>
  );
}
