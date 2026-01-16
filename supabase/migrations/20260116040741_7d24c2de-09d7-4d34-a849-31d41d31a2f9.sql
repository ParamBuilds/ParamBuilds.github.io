-- Create new enums for approval and donation status
CREATE TYPE approval_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE donation_status AS ENUM ('disabled', 'pending', 'verified', 'failed');

-- Add new columns to registrations table
ALTER TABLE public.registrations 
ADD COLUMN IF NOT EXISTS phone text,
ADD COLUMN IF NOT EXISTS approval_status approval_status DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS admin_notes text,
ADD COLUMN IF NOT EXISTS id_card_url text,
ADD COLUMN IF NOT EXISTS donation_enabled boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS donation_amount numeric,
ADD COLUMN IF NOT EXISTS donation_status donation_status DEFAULT 'disabled',
ADD COLUMN IF NOT EXISTS payment_proof_url text,
ADD COLUMN IF NOT EXISTS gst_receipt_url text;

-- Create donation_settings table for admin configuration
CREATE TABLE public.donation_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enabled boolean DEFAULT false,
  upi_id text,
  bank_details text,
  qr_image_url text,
  gst_number text,
  pan_number text,
  org_address text,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on donation_settings
ALTER TABLE public.donation_settings ENABLE ROW LEVEL SECURITY;

-- Only admins can manage donation settings
CREATE POLICY "Admins can manage donation settings"
ON public.donation_settings
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Public can read donation settings (for form display)
CREATE POLICY "Anyone can read donation settings"
ON public.donation_settings
FOR SELECT
USING (true);

-- Create storage bucket for ID cards
INSERT INTO storage.buckets (id, name, public) VALUES ('id-cards', 'id-cards', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for ID cards bucket
CREATE POLICY "Anyone can read ID cards"
ON storage.objects FOR SELECT
USING (bucket_id = 'id-cards');

CREATE POLICY "Admins can upload ID cards"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'id-cards' AND has_role(auth.uid(), 'admin'::app_role));

-- Add update policy for registrations (admin only)
CREATE POLICY "Admins can update registrations"
ON public.registrations
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Insert default donation settings row
INSERT INTO public.donation_settings (enabled) VALUES (false);