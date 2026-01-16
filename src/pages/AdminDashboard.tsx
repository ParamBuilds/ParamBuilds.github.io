import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { RegistrationFilters } from '@/components/admin/RegistrationFilters';
import { RegistrationTable } from '@/components/admin/RegistrationTable';
import { ExportButtons } from '@/components/admin/ExportButtons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LogOut, Users, Car, MapPin, Shield, CheckCircle, Clock, XCircle, ExternalLink } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type Registration = Tables<'registrations'>;

interface FilterState {
  searchTerm: string;
  state: string;
  district: string;
  ownsVehicle: string;
  approvalStatus: string;
}

const initialFilters: FilterState = {
  searchTerm: '',
  state: 'all',
  district: 'all',
  ownsVehicle: 'all',
  approvalStatus: 'all',
};

export default function AdminDashboard() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const fetchRegistrations = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRegistrations(data || []);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  // Get unique districts based on selected state
  const districts = useMemo(() => {
    if (filters.state === 'all') {
      const allDistricts = registrations
        .map(r => r.perm_district)
        .filter(Boolean) as string[];
      return [...new Set(allDistricts)].sort();
    }
    
    const stateDistricts = registrations
      .filter(r => r.perm_state === filters.state)
      .map(r => r.perm_district)
      .filter(Boolean) as string[];
    return [...new Set(stateDistricts)].sort();
  }, [registrations, filters.state]);

  // Filter registrations
  const filteredRegistrations = useMemo(() => {
    return registrations.filter(reg => {
      // Search filter
      if (filters.searchTerm) {
        const search = filters.searchTerm.toLowerCase();
        const matchesSearch = 
          reg.full_name.toLowerCase().includes(search) ||
          reg.application_id.toLowerCase().includes(search) ||
          reg.email?.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Approval status filter
      if (filters.approvalStatus !== 'all') {
        const status = reg.approval_status || 'pending';
        if (status !== filters.approvalStatus) return false;
      }

      // State filter
      if (filters.state !== 'all' && reg.perm_state !== filters.state) {
        return false;
      }

      // District filter
      if (filters.district !== 'all' && reg.perm_district !== filters.district) {
        return false;
      }

      // Vehicle filter
      if (filters.ownsVehicle !== 'all') {
        const ownsVehicle = filters.ownsVehicle === 'yes';
        if (reg.owns_vehicle !== ownsVehicle) return false;
      }

      return true;
    });
  }, [registrations, filters]);

  // Statistics
  const stats = useMemo(() => {
    const total = registrations.length;
    const pending = registrations.filter(r => !r.approval_status || r.approval_status === 'pending').length;
    const approved = registrations.filter(r => r.approval_status === 'approved').length;
    const rejected = registrations.filter(r => r.approval_status === 'rejected').length;
    const withVehicles = registrations.filter(r => r.owns_vehicle).length;
    return { total, pending, approved, rejected, withVehicles };
  }, [registrations]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">JAN JAGRAN SEVA SAMITI</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild className="hidden sm:flex">
              <Link to="/verify" target="_blank">
                <ExternalLink className="h-4 w-4 mr-2" />
                Public Verify
              </Link>
            </Button>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user?.email}</p>
              <Badge variant="outline" className="text-xs">
                {isAdmin ? 'Admin' : 'Viewer'}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{stats.total}</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-soft border-l-4 border-l-yellow-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-soft border-l-4 border-l-secondary">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Approved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-secondary">{stats.approved}</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-soft border-l-4 border-l-destructive">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <XCircle className="h-4 w-4" />
                Rejected
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-destructive">{stats.rejected}</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Car className="h-4 w-4" />
                With Vehicles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-accent">{stats.withVehicles}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <RegistrationFilters
          filters={filters}
          onFilterChange={setFilters}
          onReset={() => setFilters(initialFilters)}
          districts={districts}
        />

        {/* Table Header with Export */}
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between py-4">
            <CardTitle className="text-lg">
              Registrations
              <Badge variant="secondary" className="ml-2">
                {filteredRegistrations.length}
              </Badge>
            </CardTitle>
            <ExportButtons 
              registrations={filteredRegistrations} 
              isLoading={isLoading}
            />
          </CardHeader>
          <CardContent className="pt-0">
            <RegistrationTable 
              registrations={filteredRegistrations} 
              isLoading={isLoading}
              onRefresh={fetchRegistrations}
              isAdmin={isAdmin}
            />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
