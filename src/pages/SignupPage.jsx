import { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import axios from 'axios';
import './SignupPage.css';

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setLoading(true);
    // Simulate API call
    

   
    axios.post('/http://localhost:3000/user/register', {username, email, password })
    .then((response) => {
   alert('Account created successfully!');

    
    })
    .catch((error) => {
    console.error(error);
    })
    .finally(() => setLoading(false))
    ;

  

  };

  const passwordsMatch = password === confirmPassword && password.length > 0;

  return (
    <div className="signup-container">
      {/* LEFT SIDE - Background Image Section */}
      <div className="signup-left-section show">
        {/* Background Image */}
        <div className="signup-bg-image" />

        {/* Dark Overlay */}
        <div className="signup-overlay" />

        {/* Tagline */}
        <div className="signup-tagline">
          <div className="signup-tagline-content">
            <h1>
              Your voice
              <br />
              matters.
            </h1>
            <p>
              Join the community of intelligent voters and shape the future with data-driven insights.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Signup Form */}
      <div className="signup-right-section">
        <div className="signup-form-wrapper">
          {/* Header */}
          <div className="signup-header">
            <h2>Join Pollify</h2>
            <p>Create your account and start voting</p>
          </div>

          {/* Glass Card Form */}
          <div className="signup-card">
            <form onSubmit={handleSignup}>
              {/* Username Field */}
              <div className="form-group">
                <label>Username</label>
                <div className="form-input-wrapper">
                  <User />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose your username"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label>Email Address</label>
                <div className="form-input-wrapper">
                  <Mail />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="form-group">
                <label>Password</label>
                <div className="form-input-wrapper">
                  <Lock />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="form-input"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="form-input-icon-btn"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="form-group">
                <label>Confirm Password</label>
                <div className="form-input-wrapper">
                  <Lock />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`form-input ${
                      confirmPassword
                        ? passwordsMatch
                          ? 'password-match'
                          : 'password-mismatch'
                        : ''
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="form-input-icon-btn"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms Agreement */}
              <label className="form-checkbox-group">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="form-checkbox"
                />
                <span className="form-checkbox-label">
                  I agree to the{' '}
                  <a href="#">Terms of Service</a> and{' '}
                  <a href="#">Privacy Policy</a>
                </span>
              </label>

              {/* Create Account Button */}
              <button
                type="submit"
                disabled={loading || !agreeTerms || !passwordsMatch}
                className="submit-btn"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>

              {/* Divider */}
              <div className="form-divider">
                <div className="form-divider-line"></div>
                <div className="form-divider-text">Already have an account?</div>
              </div>

              {/* Login Link */}
              <a href="/login" className="login-link">
                Sign In
              </a>
            </form>
          </div>

          {/* Footer Text */}
          <p className="signup-footer">
            We'll never share your personal data. Learn about our{' '}
            <a href="#">data practices</a>
          </p>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="mobile-header">
        <p>Pollify</p>
      </div>
    </div>
  );
}
