import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { indianStates } from '@/lib/indianStates';
import { Filter, RotateCcw, Search } from 'lucide-react';

interface FilterState {
  searchTerm: string;
  state: string;
  district: string;
  ownsVehicle: string;
  approvalStatus: string;
}

interface RegistrationFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
  districts: string[];
}

export function RegistrationFilters({ 
  filters, 
  onFilterChange, 
  onReset,
  districts 
}: RegistrationFiltersProps) {
  return (
    <Card className="shadow-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Filter className="h-5 w-5 text-primary" />
          Filter Registrations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <Label htmlFor="search" className="text-sm">Search</Label>
            <div className="relative mt-1.5">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Name, Application ID, Email..."
                value={filters.searchTerm}
                onChange={(e) => onFilterChange({ ...filters, searchTerm: e.target.value })}
                className="pl-10"
              />
            </div>
          </div>

          {/* Approval Status Filter */}
          <div>
            <Label className="text-sm">Status</Label>
            <Select 
              value={filters.approvalStatus} 
              onValueChange={(value) => onFilterChange({ ...filters, approvalStatus: value })}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* State Filter */}
          <div>
            <Label className="text-sm">State</Label>
            <Select 
              value={filters.state} 
              onValueChange={(value) => onFilterChange({ ...filters, state: value, district: '' })}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {indianStates.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* District Filter */}
          <div>
            <Label className="text-sm">District</Label>
            <Select 
              value={filters.district} 
              onValueChange={(value) => onFilterChange({ ...filters, district: value })}
              disabled={districts.length === 0}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="All Districts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                {districts.map((district) => (
                  <SelectItem key={district} value={district}>{district}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Vehicle Filter */}
          <div>
            <Label className="text-sm">Vehicle Owner</Label>
            <Select 
              value={filters.ownsVehicle} 
              onValueChange={(value) => onFilterChange({ ...filters, ownsVehicle: value })}
            >
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={onReset} className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
