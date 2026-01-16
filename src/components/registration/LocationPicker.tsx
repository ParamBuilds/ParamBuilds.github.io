import { useState } from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface LocationPickerProps {
  locationLink?: string;
  latitude?: number;
  longitude?: number;
  onLocationChange: (link: string, lat?: number, lng?: number) => void;
}

const LocationPicker = ({
  locationLink,
  latitude,
  longitude,
  onLocationChange,
}: LocationPickerProps) => {
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Your browser doesn't support location services",
        variant: "destructive",
      });
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude: lat, longitude: lng } = position.coords;
        const mapsLink = `https://www.google.com/maps?q=${lat},${lng}`;
        onLocationChange(mapsLink, lat, lng);
        toast({
          title: "Location captured",
          description: "Your current location has been saved",
        });
        setIsGettingLocation(false);
      },
      (error) => {
        console.error("Location error:", error);
        toast({
          title: "Location access denied",
          description: "Please enable location permissions and try again",
          variant: "destructive",
        });
        setIsGettingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-foreground flex items-center gap-2">
        <MapPin className="w-4 h-4 text-primary" />
        Location Sharing
      </label>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={handleGetCurrentLocation}
          disabled={isGettingLocation}
          className="flex items-center gap-2 border-primary/30 hover:bg-primary/5"
        >
          <Navigation className={`w-4 h-4 ${isGettingLocation ? "animate-pulse" : ""}`} />
          {isGettingLocation ? "Getting Location..." : "Share Live Location"}
        </Button>

        <div className="text-sm text-muted-foreground flex items-center">
          OR
        </div>

        <Input
          placeholder="Paste Google Maps link"
          value={locationLink || ""}
          onChange={(e) => onLocationChange(e.target.value)}
          className="flex-1"
        />
      </div>

      {/* Location Preview */}
      {(latitude && longitude) || locationLink ? (
        <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-foreground font-medium">Location Captured</span>
            </div>
            
            {locationLink && (
              <a
                href={locationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-accent hover:underline"
              >
                View on Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
          
          {latitude && longitude && (
            <p className="text-xs text-muted-foreground mt-2">
              Coordinates: {latitude.toFixed(6)}, {longitude.toFixed(6)}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default LocationPicker;
