import { CheckCircle, Printer, Home, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface SuccessPageProps {
  applicationId: string;
  fullName: string;
  onGoHome: () => void;
}

const SuccessPage = ({ applicationId, fullName, onGoHome }: SuccessPageProps) => {
  const handlePrint = () => {
    window.print();
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(applicationId);
    toast({
      title: "Copied!",
      description: "Application ID copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen tricolor-bg flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-card rounded-2xl shadow-card p-8 text-center space-y-6 animate-fadeIn">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center success-pulse">
              <CheckCircle className="w-16 h-16 text-secondary" />
            </div>
          </div>

          {/* Flag */}
          <div className="text-5xl float-animation">🇮🇳</div>

          {/* Success Message */}
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              Registration Successful!
            </h1>
            <p className="text-muted-foreground">
              पंजीकरण सफलतापूर्वक पूर्ण हुआ
            </p>
          </div>

          {/* Details Card */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 space-y-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Applicant Name</p>
              <p className="text-lg font-semibold text-foreground">{fullName}</p>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Application ID</p>
              <div className="flex items-center justify-center gap-2">
                <code className="text-xl font-mono font-bold text-primary bg-primary/10 px-4 py-2 rounded-lg">
                  {applicationId}
                </code>
                <button
                  onClick={handleCopyId}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Copy to clipboard"
                >
                  <Copy className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-4">
            <p className="font-medium text-foreground mb-2">Important:</p>
            <ul className="text-left space-y-1 list-disc list-inside">
              <li>Please save your Application ID for future reference</li>
              <li>You will receive a confirmation email shortly</li>
              <li>Print this page for your records</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={handlePrint}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print Confirmation
            </Button>
            <Button
              onClick={onGoHome}
              className="flex items-center gap-2 hero-gradient text-primary-foreground shadow-button hover:opacity-90"
            >
              <Home className="w-4 h-4" />
              Submit Another
            </Button>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              Jan Jagriti Seva Samiti • जन जागृति सेवा समिति
            </p>
            <div className="flex justify-center gap-2 mt-2">
              <div className="w-6 h-1 rounded-full bg-saffron" />
              <div className="w-6 h-1 rounded-full bg-white border" />
              <div className="w-6 h-1 rounded-full bg-indian-green" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
