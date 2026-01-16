import { Button } from '@/components/ui/button';
import { FileSpreadsheet, FileText, Download } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type Registration = Tables<'registrations'>;

interface ExportButtonsProps {
  registrations: Registration[];
  isLoading: boolean;
}

export function ExportButtons({ registrations, isLoading }: ExportButtonsProps) {
  const formatDataForExport = () => {
    return registrations.map(reg => ({
      'Application ID': reg.application_id,
      'Full Name': reg.full_name,
      'Email': reg.email || '',
      'Marital Status': reg.marital_status,
      'Children': reg.number_of_children || 0,
      'Aadhaar Number': reg.aadhaar_number || '',
      'Permanent House No': reg.perm_house_no || '',
      'Permanent Street': reg.perm_street || '',
      'Permanent City': reg.perm_city || '',
      'Permanent District': reg.perm_district || '',
      'Permanent State': reg.perm_state || '',
      'Permanent Pincode': reg.perm_pincode || '',
      'Present House No': reg.present_house_no || '',
      'Present Street': reg.present_street || '',
      'Present City': reg.present_city || '',
      'Present District': reg.present_district || '',
      'Present State': reg.present_state || '',
      'Present Pincode': reg.present_pincode || '',
      'Bank Name': reg.bank_name || '',
      'Branch Name': reg.branch_name || '',
      'IFSC Code': reg.ifsc_code || '',
      'Account Number': reg.account_number || '',
      'Account Holder': reg.account_holder_name || '',
      'Owns Vehicle': reg.owns_vehicle ? 'Yes' : 'No',
      'Number of Vehicles': reg.number_of_vehicles || 0,
      'Vehicle Types': reg.vehicle_types?.join(', ') || '',
      'Registration Numbers': reg.vehicle_registration_numbers?.join(', ') || '',
      'Education': reg.education_qualification || '',
      'Years Experience': reg.years_of_experience || 0,
      'Occupation': reg.field_occupation || '',
      'Organization': reg.organization_name || '',
      'Location Link': reg.location_link || '',
      'Latitude': reg.latitude || '',
      'Longitude': reg.longitude || '',
      'Registration Date': new Date(reg.created_at).toLocaleDateString('en-IN'),
    }));
  };

  const downloadCSV = () => {
    const data = formatDataForExport();
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = String(row[header as keyof typeof row]);
          // Escape commas and quotes
          if (value.includes(',') || value.includes('"') || value.includes('\n')) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `registrations_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadExcel = () => {
    const data = formatDataForExport();
    if (data.length === 0) return;

    // Create Excel XML format
    const headers = Object.keys(data[0]);
    
    let excelContent = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Registrations">
    <Table>
      <Row>
        ${headers.map(h => `<Cell><Data ss:Type="String">${h}</Data></Cell>`).join('')}
      </Row>
      ${data.map(row => `
      <Row>
        ${headers.map(header => {
          const value = String(row[header as keyof typeof row]).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          return `<Cell><Data ss:Type="String">${value}</Data></Cell>`;
        }).join('')}
      </Row>
      `).join('')}
    </Table>
  </Worksheet>
</Workbook>`;

    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `registrations_${new Date().toISOString().split('T')[0]}.xls`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={downloadCSV}
        disabled={isLoading || registrations.length === 0}
        className="flex items-center gap-2"
      >
        <FileText className="h-4 w-4" />
        CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={downloadExcel}
        disabled={isLoading || registrations.length === 0}
        className="flex items-center gap-2"
      >
        <FileSpreadsheet className="h-4 w-4" />
        Excel
      </Button>
    </div>
  );
}
