import React from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Bell, Heart, MessageCircle, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockNotifications = [
  {
    id: 1,
    type: 'vote',
    text: 'Sarah Smith voted on your poll "What\'s the best JavaScript framework in 2024?"',
    time: '10 mins ago',
    read: false,
    icon: <BarChart2 size={20} className="text-primary-custom" />
  },
  {
    id: 2,
    type: 'comment',
    text: 'Jane Doe commented on your poll "Should remote work be the standard?"',
    time: '2 hours ago',
    read: false,
    icon: <MessageCircle size={20} className="text-success" />
  },
  {
    id: 3,
    type: 'like',
    text: 'Mike liked your comment on "Light mode or Dark mode?"',
    time: '1 day ago',
    read: true,
    icon: <Heart size={20} className="text-danger" />
  }
];

const Notifications = () => {
  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="fw-bold mb-0">Notifications</h4>
              <p className="text-muted mb-0 small">Stay updated on your activity.</p>
            </div>
            <button className="btn btn-link text-primary-custom text-decoration-none fw-medium">
              Mark all as read
            </button>
          </div>

          <div className="card-custom border-0 bg-white p-0">
            <div className="list-group list-group-flush rounded-3">
              {mockNotifications.map(notification => (
                <Link 
                  to="/poll-details" 
                  key={notification.id} 
                  className={`list-group-item list-group-item-action p-4 border-bottom ${!notification.read ? 'bg-light bg-opacity-50' : 'bg-white'}`}
                >
                  <div className="d-flex gap-3 align-items-start">
                    <div className="bg-white p-2 rounded-circle shadow-sm border mt-1">
                      {notification.icon}
                    </div>
                    <div className="flex-grow-1">
                      <p className={`mb-1 ${!notification.read ? 'fw-bold' : 'text-dark'}`}>
                        {notification.text}
                      </p>
                      <small className="text-muted d-flex align-items-center gap-1">
                        <Bell size={12} /> {notification.time}
                      </small>
                    </div>
                    {!notification.read && (
                      <div className="bg-primary rounded-circle mt-2" style={{ width: '8px', height: '8px', backgroundColor: 'var(--primary-color) !important' }}></div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
