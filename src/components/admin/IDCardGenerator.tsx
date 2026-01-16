import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, CreditCard, Loader2 } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type Registration = Tables<'registrations'>;

interface IDCardGeneratorProps {
  registration: Registration;
  verifyBaseUrl?: string;
}

export function IDCardGenerator({ registration, verifyBaseUrl = window.location.origin }: IDCardGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const verifyUrl = `${verifyBaseUrl}/verify?appId=${registration.application_id}`;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    
    try {
      // Create a canvas to render the ID card
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');

      // ID card dimensions (85mm x 55mm at 300 DPI)
      const width = 1004; // 85mm
      const height = 650; // 55mm
      canvas.width = width;
      canvas.height = height;

      // Background gradient (saffron to light saffron)
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#FF9933');
      gradient.addColorStop(1, '#FFB366');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // White content area
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.roundRect(20, 20, width - 40, height - 40, 20);
      ctx.fill();

      // Header bar
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(20, 20, width - 40, 80);

      // Organization name
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('JAN JAGRAN SEVA SAMITI', width / 2, 65);

      // Subtitle
      ctx.font = '16px Arial';
      ctx.fillText('जन जागृति सेवा समिति', width / 2, 88);

      // Member photo placeholder
      const photoX = 60;
      const photoY = 130;
      const photoSize = 160;

      ctx.strokeStyle = '#FF9933';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
      ctx.stroke();

      // Load and draw photo if available
      if (registration.photo_url) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = registration.photo_url!;
        });

        ctx.save();
        ctx.beginPath();
        ctx.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2 - 5, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, photoX + 5, photoY + 5, photoSize - 10, photoSize - 10);
        ctx.restore();
      } else {
        // Placeholder
        ctx.fillStyle = '#E5E5E5';
        ctx.beginPath();
        ctx.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2 - 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#999';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Photo', photoX + photoSize / 2, photoY + photoSize / 2 + 5);
      }

      // Member details
      const detailsX = 260;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#333';

      ctx.font = 'bold 24px Arial';
      ctx.fillText(registration.full_name.toUpperCase(), detailsX, 160);

      ctx.font = '16px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText(`Application ID:`, detailsX, 200);
      ctx.fillStyle = '#FF9933';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(registration.application_id, detailsX + 120, 200);

      ctx.font = '16px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText(`District: ${registration.perm_district || 'N/A'}`, detailsX, 240);
      ctx.fillText(`State: ${registration.perm_state || 'N/A'}`, detailsX, 270);

      // Verified badge
      if (registration.approval_status === 'approved') {
        ctx.fillStyle = '#228B22';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('✓ VERIFIED MEMBER', detailsX, 310);
      }

      // QR Code - Render SVG to canvas
      const qrSize = 120;
      const qrX = width - qrSize - 60;
      const qrY = 130;

      // Create a temporary div to render QR code
      const qrDiv = document.createElement('div');
      qrDiv.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${qrSize}" height="${qrSize}">
          ${document.querySelector('.qr-code-svg')?.innerHTML || ''}
        </svg>
      `;

      // Draw QR background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

      // Footer
      ctx.fillStyle = '#228B22';
      ctx.fillRect(20, height - 80, width - 40, 60);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '14px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`Issued: ${formatDate(registration.created_at)}`, 40, height - 45);

      ctx.textAlign = 'right';
      ctx.fillText('Scan QR to verify', width - 40, height - 45);

      // Download
      const link = document.createElement('a');
      link.download = `ID-Card-${registration.application_id}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

    } catch (error) {
      console.error('Error generating ID card:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (registration.approval_status !== 'approved') {
    return (
      <div className="text-sm text-muted-foreground italic">
        ID Card available after approval
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Preview */}
      <Card className="overflow-hidden bg-gradient-to-br from-saffron to-saffron-light p-1">
        <CardContent className="bg-white rounded p-4">
          <div className="flex items-start gap-4">
            {/* Photo */}
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-saffron flex-shrink-0">
              {registration.photo_url ? (
                <img 
                  src={registration.photo_url} 
                  alt={registration.full_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground text-xs">
                  Photo
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm truncate">{registration.full_name}</h4>
              <p className="text-xs font-mono text-primary">{registration.application_id}</p>
              <p className="text-xs text-muted-foreground">
                {registration.perm_district}, {registration.perm_state}
              </p>
            </div>

            {/* QR Code */}
            <div className="qr-code-svg flex-shrink-0">
              <QRCodeSVG 
                value={verifyUrl}
                size={60}
                level="M"
                includeMargin={false}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Download Button */}
      <Button
        onClick={handleDownload}
        disabled={isGenerating}
        className="w-full hero-gradient text-primary-foreground"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Download className="h-4 w-4 mr-2" />
            Download ID Card
          </>
        )}
      </Button>
    </div>
  );
}