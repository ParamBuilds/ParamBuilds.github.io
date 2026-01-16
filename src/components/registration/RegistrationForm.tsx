import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Loader2, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

import FormHeader from "./FormHeader";
import ProgressIndicator from "./ProgressIndicator";
import PersonalDetailsStep from "./steps/PersonalDetailsStep";
import AddressDetailsStep from "./steps/AddressDetailsStep";
import BankVehicleStep from "./steps/BankVehicleStep";
import EducationStep from "./steps/EducationStep";
import SuccessPage from "./SuccessPage";

import { 
  registrationSchema, 
  personalDetailsSchema, 
  addressSchema, 
  bankVehicleSchema,
  educationSchema,
  type RegistrationFormData 
} from "@/lib/validations";

const steps = ["Personal", "Address", "Bank & Vehicle", "Education"];

const RegistrationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    applicationId: string;
    fullName: string;
  } | null>(null);

  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      maritalStatus: "unmarried",
      sameAsPermanent: false,
      ownsVehicle: false,
      confirmed: false,
      numberOfChildren: 0,
      numberOfVehicles: 0,
      yearsOfExperience: 0,
      vehicleTypes: [],
      vehicleRegistrationNumbers: [],
    },
    mode: "onChange",
  });

  const validateCurrentStep = async () => {
    const values = form.getValues();
    
    try {
      switch (currentStep) {
        case 1:
          await personalDetailsSchema.parseAsync(values);
          break;
        case 2:
          await addressSchema.parseAsync(values);
          break;
        case 3:
          await bankVehicleSchema.parseAsync(values);
          break;
        case 4:
          await educationSchema.parseAsync(values);
          break;
      }
      return true;
    } catch (error) {
      // Trigger validation to show errors
      if (currentStep === 1) {
        form.trigger(["fullName", "email", "aadhaarNumber"]);
      } else if (currentStep === 2) {
        form.trigger(["permPincode", "presentPincode"]);
      } else if (currentStep === 3) {
        form.trigger(["ifscCode"]);
      } else if (currentStep === 4) {
        form.trigger(["confirmed"]);
      }
      return false;
    }
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);

    try {
      const { data: result, error } = await supabase
        .from("members")
        .insert({
          full_name: data.fullName,
          photo_url: data.photoUrl,
          aadhaar_number: data.aadhaarNumber,
          aadhaar_photo_url: data.aadhaarPhotoUrl,
          email: data.email,
          marital_status: data.maritalStatus,
          number_of_children: data.numberOfChildren || 0,
          perm_house_no: data.permHouseNo,
          perm_street: data.permStreet,
          perm_city: data.permCity,
          perm_district: data.permDistrict,
          perm_state: data.permState,
          perm_pincode: data.permPincode,
          same_as_permanent: data.sameAsPermanent,
          present_house_no: data.presentHouseNo,
          present_street: data.presentStreet,
          present_city: data.presentCity,
          present_district: data.presentDistrict,
          present_state: data.presentState,
          present_pincode: data.presentPincode,
          location_link: data.locationLink,
          latitude: data.latitude,
          longitude: data.longitude,
          bank_name: data.bankName,
          branch_name: data.branchName,
          ifsc_code: data.ifscCode,
          account_number: data.accountNumber,
          account_holder_name: data.accountHolderName,
          owns_vehicle: data.ownsVehicle,
          number_of_vehicles: data.numberOfVehicles || 0,
          vehicle_types: data.vehicleTypes || [],
          vehicle_registration_numbers: data.vehicleRegistrationNumbers || [],
          education_qualification: data.educationQualification,
          years_of_experience: data.yearsOfExperience || 0,
          field_occupation: data.fieldOccupation,
          organization_name: data.organizationName,
          confirmed: data.confirmed,
        })
        .select("id, full_name")
        .single();

      if (error) throw error;

      setSubmittedData({
  applicationId: result.id,
  fullName: result.full_name,
});

toast({
  title: "Registration Successful! 🎉",
  description: `Your Application ID: ${result.id}`,
});

    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Submission Failed",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoHome = () => {
    setSubmittedData(null);
    setCurrentStep(1);
    form.reset();
  };

  // Show success page after submission
  if (submittedData) {
    return (
      <SuccessPage
        applicationId={submittedData.applicationId}
        fullName={submittedData.fullName}
        onGoHome={handleGoHome}
      />
    );
  }

  return (
    <div className="min-h-screen tricolor-bg py-6 px-4 sm:py-10">
      <div className="max-w-2xl mx-auto">
        {/* Form Card */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-animated">
            <FormHeader />
            <ProgressIndicator
              currentStep={currentStep}
              totalSteps={steps.length}
              steps={steps}
            />
          </div>

          {/* Form Content */}
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="p-6 sm:p-8">
              {currentStep === 1 && <PersonalDetailsStep form={form} />}
              {currentStep === 2 && <AddressDetailsStep form={form} />}
              {currentStep === 3 && <BankVehicleStep form={form} />}
              {currentStep === 4 && <EducationStep form={form} />}
            </div>

            {/* Navigation Buttons */}
            <div className="p-6 sm:p-8 bg-muted/30 border-t flex flex-col sm:flex-row gap-3 justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              {currentStep < steps.length ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 hero-gradient text-primary-foreground shadow-button hover:opacity-90"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 hero-gradient text-primary-foreground shadow-button hover:opacity-90 min-w-[140px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Form
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>© 2024 Jan Jagriti Seva Samiti. All rights reserved.</p>
          <div className="flex justify-center gap-2 mt-2">
            <div className="w-8 h-1 rounded-full bg-saffron" />
            <div className="w-8 h-1 rounded-full bg-white border" />
            <div className="w-8 h-1 rounded-full bg-indian-green" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
