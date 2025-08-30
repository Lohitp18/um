import React from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'pending' | 'approved' | 'rejected';
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const configs = {
    pending: {
      icon: Clock,
      text: 'Pending',
      classes: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    },
    approved: {
      icon: CheckCircle,
      text: 'Approved',
      classes: 'bg-green-100 text-green-800 border-green-200'
    },
    rejected: {
      icon: XCircle,
      text: 'Rejected',
      classes: 'bg-red-100 text-red-800 border-red-200'
    }
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${config.classes} ${className}`}>
      <Icon className="h-3 w-3" />
      {config.text}
    </span>
  );
};

export default StatusBadge;