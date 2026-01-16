import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, MapPin, Car, GraduationCap, Building2, CreditCard } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { ApprovalActions } from './ApprovalActions';
import { IDCardGenerator } from './IDCardGenerator';
import type { Tables } from '@/integrations/supabase/types';

type Registration = Tables<'registrations'>;

interface RegistrationTableProps {
  registrations: Registration[];
  isLoading: boolean;
  onRefresh?: () => void;
  isAdmin?: boolean;
}

export function RegistrationTable({ registrations, isLoading, onRefresh, isAdmin = false }: RegistrationTableProps) {
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (registrations.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No registrations found matching your filters.
      </div>
    );
  }

  return (
    <>
      <div className="rounded-lg border overflow-hidden">
        <ScrollArea className="w-full">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Application ID</TableHead>
                <TableHead className="font-semibold">Full Name</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">State</TableHead>
                <TableHead className="font-semibold">District</TableHead>
                <TableHead className="font-semibold">Vehicle</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {registrations.map((reg) => (
                <TableRow key={reg.id} className="hover:bg-muted/30">
                  <TableCell className="font-mono text-sm font-medium text-primary">
                    {reg.application_id}
                  </TableCell>
                  <TableCell className="font-medium">{reg.full_name}</TableCell>
                  <TableCell>
                    <StatusBadge status={reg.approval_status} size="sm" />
                  </TableCell>
                  <TableCell>{reg.perm_state || '-'}</TableCell>
                  <TableCell>{reg.perm_district || '-'}</TableCell>
                  <TableCell>
                    {reg.owns_vehicle ? (
                      <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                        <Car className="h-3 w-3 mr-1" />
                        {reg.number_of_vehicles || 0}
                      </Badge>
                    ) : (
                      <Badge variant="outline">No</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(reg.created_at)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedRegistration(reg)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <span className="font-mono text-primary">{reg.application_id}</span>
                            <span className="text-muted-foreground">|</span>
                            <span>{reg.full_name}</span>
                            <StatusBadge status={reg.approval_status} size="sm" />
                          </DialogTitle>
                        </DialogHeader>
                        
                        <Tabs defaultValue="details" className="w-full">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="details">Details</TabsTrigger>
                            <TabsTrigger value="idcard">
                              <CreditCard className="h-4 w-4 mr-1" />
                              ID Card
                            </TabsTrigger>
                            {isAdmin && <TabsTrigger value="actions">Actions</TabsTrigger>}
                          </TabsList>
                          
                          <TabsContent value="details" className="mt-4">
                            <RegistrationDetails registration={reg} />
                          </TabsContent>
                          
                          <TabsContent value="idcard" className="mt-4">
                            <IDCardGenerator registration={reg} />
                          </TabsContent>
                          
                          {isAdmin && (
                            <TabsContent value="actions" className="mt-4 space-y-4">
                              <div>
                                <h4 className="font-medium mb-2">Change Status</h4>
                                <ApprovalActions 
                                  registration={reg} 
                                  onUpdate={() => onRefresh?.()} 
                                />
                              </div>
                              
                              {reg.admin_notes && (
                                <div>
                                  <h4 className="font-medium mb-2">Admin Notes</h4>
                                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                    {reg.admin_notes}
                                  </p>
                                </div>
                              )}
                            </TabsContent>
                          )}
                        </Tabs>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </div>
    </>
  );
}

function RegistrationDetails({ registration }: { registration: Registration }) {
  const sections = [
    {
      title: 'Personal Information',
      icon: <GraduationCap className="h-4 w-4" />,
      items: [
        { label: 'Email', value: registration.email },
        { label: 'Phone', value: registration.phone },
        { label: 'Marital Status', value: registration.marital_status },
        { label: 'Children', value: registration.number_of_children?.toString() },
        { label: 'Aadhaar Number', value: registration.aadhaar_number ? '••••' + registration.aadhaar_number.slice(-4) : null },
      ],
    },
    {
      title: 'Permanent Address',
      icon: <MapPin className="h-4 w-4" />,
      items: [
        { label: 'House No', value: registration.perm_house_no },
        { label: 'Street', value: registration.perm_street },
        { label: 'City', value: registration.perm_city },
        { label: 'District', value: registration.perm_district },
        { label: 'State', value: registration.perm_state },
        { label: 'Pincode', value: registration.perm_pincode },
      ],
    },
    {
      title: 'Vehicle Details',
      icon: <Car className="h-4 w-4" />,
      items: [
        { label: 'Owns Vehicle', value: registration.owns_vehicle ? 'Yes' : 'No' },
        { label: 'Number of Vehicles', value: registration.number_of_vehicles?.toString() },
        { label: 'Vehicle Types', value: registration.vehicle_types?.join(', ') },
        { label: 'Registration Numbers', value: registration.vehicle_registration_numbers?.join(', ') },
      ],
    },
    {
      title: 'Bank Details',
      icon: <Building2 className="h-4 w-4" />,
      items: [
        { label: 'Bank Name', value: registration.bank_name },
        { label: 'Branch', value: registration.branch_name },
        { label: 'IFSC', value: registration.ifsc_code },
        { label: 'Account Holder', value: registration.account_holder_name },
        { label: 'Account Number', value: registration.account_number ? '••••' + registration.account_number.slice(-4) : null },
      ],
    },
    {
      title: 'Education & Experience',
      icon: <GraduationCap className="h-4 w-4" />,
      items: [
        { label: 'Qualification', value: registration.education_qualification },
        { label: 'Years of Experience', value: registration.years_of_experience?.toString() },
        { label: 'Field/Occupation', value: registration.field_occupation },
        { label: 'Organization', value: registration.organization_name },
      ],
    },
  ];

  return (
    <div className="space-y-6 py-4">
      {/* Photo */}
      {registration.photo_url && (
        <div className="flex justify-center">
          <img 
            src={registration.photo_url} 
            alt={registration.full_name}
            className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
          />
        </div>
      )}

      {sections.map((section) => (
        <div key={section.title} className="space-y-3">
          <h3 className="font-semibold flex items-center gap-2 text-foreground">
            {section.icon}
            {section.title}
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {section.items.map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-muted-foreground">{item.label}:</span>
                <span className="font-medium text-right">{item.value || '-'}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Location */}
      {registration.location_link && (
        <div>
          <h3 className="font-semibold flex items-center gap-2 text-foreground mb-2">
            <MapPin className="h-4 w-4" />
            Location
          </h3>
          <a 
            href={registration.location_link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline text-sm"
          >
            View on Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
