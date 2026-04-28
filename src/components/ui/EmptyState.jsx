import React from 'react';
import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({ 
  icon: Icon = Inbox, 
  title = "No polls available yet.", 
  description = "Get started by creating your first poll and gathering opinions.",
  actionText = "Create Poll",
  actionLink = "/create-poll"
}) => {
  return (
    <div className="card-custom text-center py-5">
      <div className="d-inline-flex align-items-center justify-content-center bg-light rounded-circle mb-4" style={{ width: '80px', height: '80px' }}>
        <Icon size={40} className="text-muted" />
      </div>
      <h4 className="fw-bold mb-2">{title}</h4>
      <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>
        {description}
      </p>
      {actionText && (
        <Link to={actionLink} className="btn btn-primary-custom px-4">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
