import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const Register = () => {
  return (
    <AuthLayout>
      <div className="card-custom border-0 p-4 p-md-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary-custom" style={{ letterSpacing: '-0.5px' }}>Join Pollify</h2>
          <p className="text-muted">Create an account to start polling.</p>
        </div>
        
        <form onSubmit={(e) => e.preventDefault()}>
          <InputField 
            label="Username" 
            type="text" 
            placeholder="Choose a username" 
          />
          <InputField 
            label="Email Address" 
            type="email" 
            placeholder="name@example.com" 
          />
          <InputField 
            label="Password" 
            type="password" 
            placeholder="Create a password" 
          />
          <InputField 
            label="Confirm Password" 
            type="password" 
            placeholder="Confirm your password" 
          />

          <Link to="/home" className="text-decoration-none">
            <Button className="w-100 py-3 mb-4 mt-3">Register</Button>
          </Link>
          
          <div className="text-center">
            <p className="text-muted mb-0">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-custom text-decoration-none fw-medium">
                Login here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Register;
