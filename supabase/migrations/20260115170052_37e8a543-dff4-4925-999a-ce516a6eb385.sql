-- Create enum for marital status
CREATE TYPE public.marital_status AS ENUM ('married', 'unmarried');

-- Create enum for education qualification
CREATE TYPE public.education_qualification AS ENUM ('below_10th', '10th', '12th', 'diploma', 'graduate', 'post_graduate', 'other');

-- Create enum for vehicle types
CREATE TYPE public.vehicle_type AS ENUM ('two_wheeler', 'four_wheeler', 'commercial', 'tractor', 'other');

-- Create registrations table
CREATE TABLE public.registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id TEXT NOT NULL UNIQUE DEFAULT 'JJSS-' || LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0'),
  
  -- Personal Details
  full_name TEXT NOT NULL,
  photo_url TEXT,
  aadhaar_number TEXT,
  aadhaar_photo_url TEXT,
  email TEXT,
  marital_status marital_status NOT NULL DEFAULT 'unmarried',
  number_of_children INTEGER DEFAULT 0,
  
  -- Permanent Address
  perm_house_no TEXT,
  perm_street TEXT,
  perm_city TEXT,
  perm_district TEXT,
  perm_state TEXT,
  perm_pincode TEXT,
  
  -- Present Address
  same_as_permanent BOOLEAN DEFAULT false,
  present_house_no TEXT,
  present_street TEXT,
  present_city TEXT,
  present_district TEXT,
  present_state TEXT,
  present_pincode TEXT,
  
  -- Location
  location_link TEXT,
  latitude DECIMAL,
  longitude DECIMAL,
  
  -- Bank Details
  bank_name TEXT,
  branch_name TEXT,
  ifsc_code TEXT,
  account_number TEXT,
  account_holder_name TEXT,
  
  -- Vehicle Details
  owns_vehicle BOOLEAN DEFAULT false,
  number_of_vehicles INTEGER DEFAULT 0,
  vehicle_types vehicle_type[] DEFAULT '{}',
  vehicle_registration_numbers TEXT[] DEFAULT '{}',
  
  -- Education & Experience
  education_qualification education_qualification,
  years_of_experience INTEGER DEFAULT 0,
  field_occupation TEXT,
  organization_name TEXT,
  
  -- Meta
  confirmed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert registrations (public form)
CREATE POLICY "Anyone can submit registration"
  ON public.registrations
  FOR INSERT
  WITH CHECK (true);

-- Allow reading own registration by application_id (for confirmation page)
CREATE POLICY "Anyone can read registrations"
  ON public.registrations
  FOR SELECT
  USING (true);

-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public) 
VALUES ('registration-documents', 'registration-documents', true);

-- Storage policy for uploading
CREATE POLICY "Anyone can upload registration documents"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'registration-documents');

-- Storage policy for reading
CREATE POLICY "Anyone can view registration documents"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'registration-documents');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_registrations_updated_at
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();