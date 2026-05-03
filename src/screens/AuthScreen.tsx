import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ChevronLeft, Apple, Globe } from 'lucide-react';
import './AuthScreen.css';

const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="page-container animate-fade-in auth-container">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={32} />
        </button>
      </div>

      <div className="auth-content centered">
        <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
        <p className="subtitle">{isLogin ? 'Sign in to sync your alarms' : 'Join us for a better morning'}</p>

        <div className="auth-form mt-xl">
          <div className="input-group">
            <Mail size={20} className="input-icon" />
            <input type="email" placeholder="Email Address" className="auth-input" />
          </div>
          <div className="input-group">
            <Lock size={20} className="input-icon" />
            <input type="password" placeholder="Password" className="auth-input" />
          </div>

          <button className="btn-primary w-full mt-md">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </div>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <button className="social-btn">
            <Globe size={24} />
            <span>Google</span>
          </button>
          <button className="social-btn">
            <Apple size={24} />
            <span>Apple</span>
          </button>
        </div>

        <button className="toggle-auth-btn" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
        </button>
      </div>
    </div>
  );
};

export default AuthScreen;
