import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type Registration = Tables<'registrations'>;

interface ApprovalActionsProps {
  registration: Registration;
  onUpdate: () => void;
}

export function ApprovalActions({ registration, onUpdate }: ApprovalActionsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [action, setAction] = useState<'approved' | 'rejected' | 'pending'>('approved');
  const [adminNotes, setAdminNotes] = useState(registration.admin_notes || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleAction = (newAction: 'approved' | 'rejected' | 'pending') => {
    setAction(newAction);
    setIsDialogOpen(true);
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('registrations')
        .update({
          approval_status: action,
          admin_notes: adminNotes,
        })
        .eq('id', registration.id);

      if (error) throw error;

      toast({
        title: 'Status Updated',
        description: `Application ${action === 'approved' ? 'approved' : action === 'rejected' ? 'rejected' : 'set to pending'} successfully.`,
      });

      setIsDialogOpen(false);
      onUpdate();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: 'Error',
        description: 'Failed to update status. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatus = registration.approval_status || 'pending';

  return (
    <>
      <div className="flex gap-2">
        {currentStatus !== 'approved' && (
          <Button
            size="sm"
            variant="outline"
            className="text-secondary border-secondary hover:bg-secondary hover:text-secondary-foreground"
            onClick={() => handleAction('approved')}
          >
            <CheckCircle className="h-4 w-4 mr-1" />
            Approve
          </Button>
        )}
        
        {currentStatus !== 'rejected' && (
          <Button
            size="sm"
            variant="outline"
            className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
            onClick={() => handleAction('rejected')}
          >
            <XCircle className="h-4 w-4 mr-1" />
            Reject
          </Button>
        )}

        {currentStatus !== 'pending' && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAction('pending')}
          >
            <Clock className="h-4 w-4 mr-1" />
            Pending
          </Button>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {action === 'approved' ? 'Approve Application' : 
               action === 'rejected' ? 'Reject Application' : 
               'Set to Pending'}
            </DialogTitle>
            <DialogDescription>
              {action === 'approved' 
                ? 'This will mark the member as verified. They will be able to download their ID card.'
                : action === 'rejected'
                  ? 'This will reject the application. Please provide a reason.'
                  : 'This will set the application back to pending status.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Admin Notes (Optional)</label>
              <Textarea
                placeholder="Add notes about this decision..."
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              className={
                action === 'approved' 
                  ? 'bg-secondary hover:bg-secondary/90' 
                  : action === 'rejected'
                    ? 'bg-destructive hover:bg-destructive/90'
                    : ''
              }
            >
              {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Confirm {action === 'approved' ? 'Approval' : action === 'rejected' ? 'Rejection' : 'Change'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}