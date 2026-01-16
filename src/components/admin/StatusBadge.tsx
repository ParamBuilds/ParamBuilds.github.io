import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

interface StatusBadgeProps {
  status: string | null;
  size?: 'sm' | 'default';
}

export function StatusBadge({ status, size = 'default' }: StatusBadgeProps) {
  const iconClass = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  const textClass = size === 'sm' ? 'text-xs' : '';

  switch (status) {
    case 'approved':
      return (
        <Badge className={`bg-secondary text-secondary-foreground ${textClass}`}>
          <CheckCircle className={`${iconClass} mr-1`} />
          Approved
        </Badge>
      );
    case 'rejected':
      return (
        <Badge variant="destructive" className={textClass}>
          <XCircle className={`${iconClass} mr-1`} />
          Rejected
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className={`bg-yellow-500/20 text-yellow-700 ${textClass}`}>
          <Clock className={`${iconClass} mr-1`} />
          Pending
        </Badge>
      );
  }
}