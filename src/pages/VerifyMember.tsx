import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  User, 
  MapPin, 
  Car,
  Shield,
  Home
} from 'lucide-react';

interface MemberData {
  application_id: string;
  full_name: string;
  photo_url: string | null;
  perm_district: string | null;
  perm_state: string | null;
  owns_vehicle: boolean | null;
  approval_status: string | null;
  created_at: string;
}

export default function VerifyMember() {
  const [searchParams] = useSearchParams();
  const [appId, setAppId] = useState(searchParams.get('appId') || '');
  const [member, setMember] = useState<MemberData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const urlAppId = searchParams.get('appId');
    if (urlAppId) {
      setAppId(urlAppId);
      handleSearch(urlAppId);
    }
  }, [searchParams]);

  const handleSearch = async (id?: string) => {
    const searchId = id || appId;
    if (!searchId.trim()) {
      setError('Please enter an Application ID');
      return;
    }

    setIsLoading(true);
    setError('');
    setSearched(true);

    try {
      const { data, error: fetchError } = await supabase
        .from('registrations')
        .select('application_id, full_name, photo_url, perm_district, perm_state, owns_vehicle, approval_status, created_at')
        .eq('application_id', searchId.trim().toUpperCase())
        .single();

      if (fetchError || !data) {
        setMember(null);
        setError('No member found with this Application ID');
      } else {
        setMember(data);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setMember(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case 'approved':
        return (
          <Badge className="bg-secondary text-secondary-foreground text-lg px-4 py-2">
            <CheckCircle className="h-5 w-5 mr-2" />
            Verified Member
          </Badge>
        );
      case 'rejected':
        return (
          <Badge variant="destructive" className="text-lg px-4 py-2">
            <XCircle className="h-5 w-5 mr-2" />
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-700 text-lg px-4 py-2">
            <Clock className="h-5 w-5 mr-2" />
            Pending Verification
          </Badge>
        );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen tricolor-bg py-8 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full hero-gradient flex items-center justify-center shadow-button">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Member Verification</h1>
          <p className="text-muted-foreground">सदस्य सत्यापन</p>
          <p className="text-sm text-muted-foreground">
            Jan Jagran Seva Samiti
          </p>
        </div>

        {/* Search Card */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg">Verify Member Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter Application ID (e.g., JJSS-123456)"
                value={appId}
                onChange={(e) => setAppId(e.target.value.toUpperCase())}
                className="font-mono"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Button 
                onClick={() => handleSearch()}
                disabled={isLoading}
                className="hero-gradient text-primary-foreground shadow-button"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {isLoading && (
          <Card className="shadow-card">
            <CardContent className="py-12 text-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
              <p className="mt-4 text-muted-foreground">Searching...</p>
            </CardContent>
          </Card>
        )}

        {!isLoading && searched && error && !member && (
          <Card className="shadow-card border-destructive/50">
            <CardContent className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-destructive">Not Found</h3>
                <p className="text-muted-foreground text-sm">{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {!isLoading && member && (
          <Card className="shadow-card overflow-hidden animate-fadeIn">
            {/* Status Banner */}
            <div className={`p-4 text-center ${
              member.approval_status === 'approved' 
                ? 'bg-secondary/20' 
                : member.approval_status === 'rejected'
                  ? 'bg-destructive/20'
                  : 'bg-yellow-500/20'
            }`}>
              {getStatusBadge(member.approval_status)}
            </div>

            <CardContent className="p-6 space-y-6">
              {/* Member Photo & Name */}
              <div className="flex items-center gap-4">
                {member.photo_url ? (
                  <img 
                    src={member.photo_url} 
                    alt={member.full_name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold text-foreground">{member.full_name}</h2>
                  <code className="text-sm font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                    {member.application_id}
                  </code>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Location:</span>
                </div>
                <div className="font-medium">
                  {member.perm_district || '-'}, {member.perm_state || '-'}
                </div>

                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Vehicle Owner:</span>
                </div>
                <div className="font-medium">
                  {member.owns_vehicle ? 'Yes' : 'No'}
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Member Since:</span>
                </div>
                <div className="font-medium">
                  {formatDate(member.created_at)}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t text-center">
                <p className="text-xs text-muted-foreground">
                  This is an official verification from Jan Jagran Seva Samiti
                </p>
                <div className="flex justify-center gap-2 mt-2">
                  <div className="w-6 h-1 rounded-full bg-saffron" />
                  <div className="w-6 h-1 rounded-full bg-white border" />
                  <div className="w-6 h-1 rounded-full bg-indian-green" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <Button variant="outline" asChild>
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Register New Member
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}