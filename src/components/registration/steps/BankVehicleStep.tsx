import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { banks } from "@/lib/indianStates";
import type { RegistrationFormData } from "@/lib/validations";
import { Building2, Car, CreditCard, Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BankVehicleStepProps {
  form: UseFormReturn<RegistrationFormData>;
}

const vehicleTypeOptions = [
  { value: "two_wheeler", label: "Two Wheeler 🏍️" },
  { value: "four_wheeler", label: "Four Wheeler 🚗" },
  { value: "commercial", label: "Commercial 🚛" },
  { value: "tractor", label: "Tractor 🚜" },
  { value: "other", label: "Other" },
] as const;

const BankVehicleStep = ({ form }: BankVehicleStepProps) => {
  const { register, watch, setValue, formState: { errors } } = form;
  const ownsVehicle = watch("ownsVehicle");
  const vehicleTypes = watch("vehicleTypes") || [];
  const registrationNumbers = watch("vehicleRegistrationNumbers") || [];
  const [newRegNumber, setNewRegNumber] = useState("");

  const handleVehicleTypeChange = (type: typeof vehicleTypeOptions[number]["value"], checked: boolean) => {
    const current = vehicleTypes || [];
    if (checked) {
      setValue("vehicleTypes", [...current, type]);
    } else {
      setValue("vehicleTypes", current.filter((t) => t !== type));
    }
  };

  const addRegistrationNumber = () => {
    if (newRegNumber.trim()) {
      setValue("vehicleRegistrationNumbers", [...registrationNumbers, newRegNumber.trim()]);
      setNewRegNumber("");
    }
  };

  const removeRegistrationNumber = (index: number) => {
    setValue(
      "vehicleRegistrationNumbers",
      registrationNumbers.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Bank Details */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Building2 className="w-5 h-5 text-primary" />
          <span>Bank Details</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="bankName">Bank Name</Label>
            <Select
              value={watch("bankName") || ""}
              onValueChange={(value) => setValue("bankName", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Bank" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50 max-h-60">
                {banks.map((bank) => (
                  <SelectItem key={bank} value={bank}>
                    {bank}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="branchName">Branch Name</Label>
            <Input
              id="branchName"
              placeholder="Enter branch name"
              {...register("branchName")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ifscCode">IFSC Code</Label>
            <Input
              id="ifscCode"
              placeholder="e.g., SBIN0001234"
              {...register("ifscCode")}
              className={`uppercase ${errors.ifscCode ? "border-destructive" : ""}`}
              onChange={(e) => setValue("ifscCode", e.target.value.toUpperCase())}
            />
            {errors.ifscCode && (
              <p className="text-sm text-destructive">{errors.ifscCode.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="accountNumber">Account Number</Label>
            <Input
              id="accountNumber"
              placeholder="Enter account number"
              {...register("accountNumber")}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="accountHolderName">Account Holder Name</Label>
            <Input
              id="accountHolderName"
              placeholder="Name as per bank records"
              {...register("accountHolderName")}
            />
          </div>
        </div>
      </div>

      {/* Vehicle Details */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Car className="w-5 h-5 text-secondary" />
          <span>Vehicle Details</span>
        </div>

        <div className="space-y-3">
          <Label>Do you own a vehicle?</Label>
          <RadioGroup
            value={ownsVehicle ? "yes" : "no"}
            onValueChange={(value) => setValue("ownsVehicle", value === "yes")}
            className="flex gap-6"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="vehicleYes" />
              <Label htmlFor="vehicleYes" className="cursor-pointer">Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="vehicleNo" />
              <Label htmlFor="vehicleNo" className="cursor-pointer">No</Label>
            </div>
          </RadioGroup>
        </div>

        {ownsVehicle && (
          <div className="space-y-4 animate-fadeIn p-4 rounded-lg bg-secondary/10 border border-secondary/20">
            <div className="space-y-2">
              <Label htmlFor="numberOfVehicles">Number of Vehicles</Label>
              <Input
                id="numberOfVehicles"
                type="number"
                min={1}
                max={50}
                placeholder="1"
                {...register("numberOfVehicles", { valueAsNumber: true })}
              />
            </div>

            <div className="space-y-3">
              <Label>Vehicle Type(s)</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vehicleTypeOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2 p-2 rounded-lg border bg-card"
                  >
                    <Checkbox
                      id={option.value}
                      checked={vehicleTypes?.includes(option.value)}
                      onCheckedChange={(checked) =>
                        handleVehicleTypeChange(option.value, checked as boolean)
                      }
                    />
                    <Label htmlFor={option.value} className="cursor-pointer text-sm">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Vehicle Registration Number(s)</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., UP32AB1234"
                  value={newRegNumber}
                  onChange={(e) => setNewRegNumber(e.target.value.toUpperCase())}
                  className="uppercase"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addRegistrationNumber}
                  className="shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {registrationNumbers.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {registrationNumbers.map((num, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      <CreditCard className="w-3 h-3" />
                      {num}
                      <button
                        type="button"
                        onClick={() => removeRegistrationNumber(index)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BankVehicleStep;
