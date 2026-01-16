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
import type { RegistrationFormData } from "@/lib/validations";
import { GraduationCap, Briefcase, Building, CheckCircle2 } from "lucide-react";

interface EducationStepProps {
  form: UseFormReturn<RegistrationFormData>;
}

const educationOptions = [
  { value: "below_10th", label: "Below 10th" },
  { value: "10th", label: "10th Pass" },
  { value: "12th", label: "12th Pass" },
  { value: "diploma", label: "Diploma" },
  { value: "graduate", label: "Graduate" },
  { value: "post_graduate", label: "Post Graduate" },
  { value: "other", label: "Other" },
] as const;

const EducationStep = ({ form }: EducationStepProps) => {
  const { register, watch, setValue, formState: { errors } } = form;
  const confirmed = watch("confirmed");

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Education */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <GraduationCap className="w-5 h-5 text-primary" />
          <span>Education Qualification</span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="educationQualification">Highest Qualification</Label>
          <Select
            value={watch("educationQualification") || ""}
            onValueChange={(value) => setValue("educationQualification", value as any)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your qualification" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {educationOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Work Experience */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Briefcase className="w-5 h-5 text-secondary" />
          <span>Work Experience</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="yearsOfExperience">Years of Experience</Label>
            <Input
              id="yearsOfExperience"
              type="number"
              min={0}
              max={60}
              placeholder="0"
              {...register("yearsOfExperience", { valueAsNumber: true })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fieldOccupation">Field / Occupation</Label>
            <Input
              id="fieldOccupation"
              placeholder="e.g., Agriculture, Business, IT"
              {...register("fieldOccupation")}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="organizationName" className="flex items-center gap-2">
              <Building className="w-4 h-4 text-muted-foreground" />
              Organization Name (Optional)
            </Label>
            <Input
              id="organizationName"
              placeholder="Current or last organization"
              {...register("organizationName")}
            />
          </div>
        </div>
      </div>

      {/* Confirmation */}
      <div className="space-y-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-dashed border-primary/20">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <CheckCircle2 className="w-5 h-5 text-indian-green" />
          <span>Declaration</span>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="confirmed"
            checked={confirmed}
            onCheckedChange={(checked) => setValue("confirmed", checked as boolean)}
            className="mt-1"
          />
          <Label htmlFor="confirmed" className="cursor-pointer text-sm leading-relaxed">
            I hereby confirm that all the information provided above is true and correct to
            the best of my knowledge. I understand that any false information may lead to
            rejection of my membership.
            <br />
            <span className="text-muted-foreground mt-2 block">
              मैं एतद्द्वारा पुष्टि करता/करती हूं कि ऊपर दी गई सभी जानकारी मेरी जानकारी के
              अनुसार सत्य और सही है।
            </span>
          </Label>
        </div>
        
        {errors.confirmed && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
            {errors.confirmed.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default EducationStep;
