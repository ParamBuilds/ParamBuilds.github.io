import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import PhotoUpload from "../PhotoUpload";
import type { RegistrationFormData } from "@/lib/validations";
import { User, Mail, CreditCard, Heart, Baby } from "lucide-react";

interface PersonalDetailsStepProps {
  form: UseFormReturn<RegistrationFormData>;
}

const PersonalDetailsStep = ({ form }: PersonalDetailsStepProps) => {
  const { register, watch, setValue, formState: { errors } } = form;
  const maritalStatus = watch("maritalStatus");

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4">
        <User className="w-5 h-5 text-primary" />
        <span>Personal Details</span>
      </div>

      {/* Full Name */}
      <div className="space-y-2">
        <Label htmlFor="fullName" className="flex items-center gap-2">
          <User className="w-4 h-4 text-muted-foreground" />
          Full Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="fullName"
          placeholder="Enter your full name"
          {...register("fullName")}
          className={errors.fullName ? "border-destructive" : ""}
        />
        {errors.fullName && (
          <p className="text-sm text-destructive">{errors.fullName.message}</p>
        )}
      </div>

      {/* Passport Photo Upload */}
      <PhotoUpload
        label="Passport Size Photo"
        value={watch("photoUrl")}
        onChange={(url) => setValue("photoUrl", url)}
        previewClassName="w-32 h-40"
      />

      {/* Aadhaar Section */}
      <div className="space-y-4 p-4 rounded-lg bg-muted/50 border">
        <Label className="flex items-center gap-2 text-base font-medium">
          <CreditCard className="w-4 h-4 text-primary" />
          Aadhaar Details
        </Label>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="aadhaarNumber" className="text-sm text-muted-foreground">
              Option 1: Enter Aadhaar Number
            </Label>
            <Input
              id="aadhaarNumber"
              placeholder="Enter 12-digit Aadhaar number"
              maxLength={12}
              {...register("aadhaarNumber")}
              className={errors.aadhaarNumber ? "border-destructive" : ""}
            />
            {errors.aadhaarNumber && (
              <p className="text-sm text-destructive">{errors.aadhaarNumber.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">
              Option 2: Upload Aadhaar Photo (Front)
            </Label>
            <PhotoUpload
              label=""
              value={watch("aadhaarPhotoUrl")}
              onChange={(url) => setValue("aadhaarPhotoUrl", url)}
              previewClassName="w-full max-w-xs h-32"
            />
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email" className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-muted-foreground" />
          Email ID
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email address"
          {...register("email")}
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Marital Status */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-muted-foreground" />
          Marital Status <span className="text-destructive">*</span>
        </Label>
        <RadioGroup
          value={maritalStatus}
          onValueChange={(value) => setValue("maritalStatus", value as "married" | "unmarried")}
          className="flex gap-6"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="married" id="married" />
            <Label htmlFor="married" className="cursor-pointer">Married</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="unmarried" id="unmarried" />
            <Label htmlFor="unmarried" className="cursor-pointer">Unmarried</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Number of Children - Conditional */}
      {maritalStatus === "married" && (
        <div className="space-y-2 animate-fadeIn">
          <Label htmlFor="numberOfChildren" className="flex items-center gap-2">
            <Baby className="w-4 h-4 text-muted-foreground" />
            Number of Children
          </Label>
          <Input
            id="numberOfChildren"
            type="number"
            min={0}
            max={20}
            placeholder="0"
            {...register("numberOfChildren", { valueAsNumber: true })}
          />
        </div>
      )}
    </div>
  );
};

export default PersonalDetailsStep;
