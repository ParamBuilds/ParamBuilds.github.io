import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import LocationPicker from "../LocationPicker";
import { indianStates } from "@/lib/indianStates";
import type { RegistrationFormData } from "@/lib/validations";
import { Home, MapPin } from "lucide-react";

interface AddressDetailsStepProps {
  form: UseFormReturn<RegistrationFormData>;
}

const AddressDetailsStep = ({ form }: AddressDetailsStepProps) => {
  const { register, watch, setValue, formState: { errors } } = form;
  const sameAsPermanent = watch("sameAsPermanent");

  // Copy permanent to present address when checkbox is checked
  useEffect(() => {
    if (sameAsPermanent) {
      setValue("presentHouseNo", watch("permHouseNo"));
      setValue("presentStreet", watch("permStreet"));
      setValue("presentCity", watch("permCity"));
      setValue("presentDistrict", watch("permDistrict"));
      setValue("presentState", watch("permState"));
      setValue("presentPincode", watch("permPincode"));
    }
  }, [sameAsPermanent, setValue, watch]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Permanent Address */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Home className="w-5 h-5 text-primary" />
          <span>Permanent Address</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="permHouseNo">House No.</Label>
            <Input
              id="permHouseNo"
              placeholder="House/Flat No."
              {...register("permHouseNo")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permStreet">Street / Area</Label>
            <Input
              id="permStreet"
              placeholder="Street, Area, Landmark"
              {...register("permStreet")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permCity">City / Village</Label>
            <Input
              id="permCity"
              placeholder="City or Village name"
              {...register("permCity")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permDistrict">District</Label>
            <Input
              id="permDistrict"
              placeholder="District name"
              {...register("permDistrict")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="permState">State</Label>
            <Select
              value={watch("permState") || ""}
              onValueChange={(value) => setValue("permState", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                {indianStates.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="permPincode">Pincode</Label>
            <Input
              id="permPincode"
              placeholder="6-digit Pincode"
              maxLength={6}
              {...register("permPincode")}
              className={errors.permPincode ? "border-destructive" : ""}
            />
            {errors.permPincode && (
              <p className="text-sm text-destructive">{errors.permPincode.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Present Address */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <MapPin className="w-5 h-5 text-secondary" />
            <span>Present Address</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/10 border border-secondary/20">
          <Checkbox
            id="sameAsPermanent"
            checked={sameAsPermanent}
            onCheckedChange={(checked) => setValue("sameAsPermanent", checked as boolean)}
          />
          <Label htmlFor="sameAsPermanent" className="cursor-pointer text-sm">
            Same as Permanent Address
          </Label>
        </div>

        {!sameAsPermanent && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
            <div className="space-y-2">
              <Label htmlFor="presentHouseNo">House No.</Label>
              <Input
                id="presentHouseNo"
                placeholder="House/Flat No."
                {...register("presentHouseNo")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="presentStreet">Street / Area</Label>
              <Input
                id="presentStreet"
                placeholder="Street, Area, Landmark"
                {...register("presentStreet")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="presentCity">City / Village</Label>
              <Input
                id="presentCity"
                placeholder="City or Village name"
                {...register("presentCity")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="presentDistrict">District</Label>
              <Input
                id="presentDistrict"
                placeholder="District name"
                {...register("presentDistrict")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="presentState">State</Label>
              <Select
                value={watch("presentState") || ""}
                onValueChange={(value) => setValue("presentState", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  {indianStates.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="presentPincode">Pincode</Label>
              <Input
                id="presentPincode"
                placeholder="6-digit Pincode"
                maxLength={6}
                {...register("presentPincode")}
                className={errors.presentPincode ? "border-destructive" : ""}
              />
              {errors.presentPincode && (
                <p className="text-sm text-destructive">{errors.presentPincode.message}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Location Sharing */}
      <LocationPicker
        locationLink={watch("locationLink")}
        latitude={watch("latitude")}
        longitude={watch("longitude")}
        onLocationChange={(link, lat, lng) => {
          setValue("locationLink", link);
          if (lat) setValue("latitude", lat);
          if (lng) setValue("longitude", lng);
        }}
      />
    </div>
  );
};

export default AddressDetailsStep;
