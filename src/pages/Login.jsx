import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const Login = () => {
  return (
    <AuthLayout>
      <div className="card-custom border-0 p-4 p-md-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary-custom" style={{ letterSpacing: '-0.5px' }}>Pollify</h2>
          <p className="text-muted">Welcome back! Please login to your account.</p>
        </div>
        
        <form onSubmit={(e) => e.preventDefault()}>
          <InputField 
            label="Email Address" 
            type="email" 
            placeholder="name@example.com" 
          />
          <InputField 
            label="Password" 
            type="password" 
            placeholder="Enter your password" 
          />
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remember" />
              <label className="form-check-label text-muted small" htmlFor="remember">
                Remember me
              </label>
            </div>
            <Link to="#" className="text-primary-custom text-decoration-none small fw-medium">
              Forgot password?
            </Link>
          </div>

          <Link to="/home" className="text-decoration-none">
            <Button className="w-100 py-3 mb-4">Login</Button>
          </Link>
          
          <div className="text-center">
            <p className="text-muted mb-0">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-custom text-decoration-none fw-medium">
                Register here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
