
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Auth() {
  const navigate = useNavigate();
    useEffect(() => {
        const checkLoginStatus = () => {
            if (localStorage.getItem('botanistLoggedIn') === 'true') {
            navigate('/', { replace: true });
            }
        };

        checkLoginStatus();
    }, [navigate]);

  const [activeTab, setActiveTab] = useState('login');

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Frontend Demo Location
  const [location, setLocation] = useState(null);
  const [locationMessage, setLocationMessage] = useState(
    'Location not shared'
  );

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isLogin = activeTab === 'login';

  // Frontend-only demo location
  const getLocation = () => {
    setError('');

    const demoLocation = {
      city: 'Dhaka',
      country: 'Bangladesh',
      fullAddress: 'Dhaka, Bangladesh',
    };

    setLocation(demoLocation);
    setLocationMessage('Location Granted: Dhaka, Bangladesh');
  };

  // Login
  const handleLogin = (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    const savedUser = JSON.parse(
      localStorage.getItem('botanistUser') || 'null'
    );

    if (!savedUser) {
      setError(
        'No account found. Please create an account first.'
      );
      return;
    }

    if (
      savedUser.email !== email.trim().toLowerCase() ||
      savedUser.password !== password
    ) {
      setError('Incorrect email address or password.');
      return;
    }

    localStorage.setItem('botanistLoggedIn', 'true');

    window.dispatchEvent(
      new Event('botanist-auth-change')
    );

    setSuccess('Login successful!');

    navigate('/');
  };

  // Sign Up
  const handleSignup = (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (!username.trim()) {
      setError('Please enter your username.');
      return;
    }

    if (password.length < 6) {
      setError(
        'Password must contain at least 6 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem('botanistUser') || 'null'
    );

    if (
      existingUser &&
      existingUser.email === email.trim().toLowerCase()
    ) {
      setError(
        'An account with this email already exists.'
      );
      return;
    }

    const newUser = {
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password: password,

      location: location,
      locationMessage: location
        ? 'Dhaka, Bangladesh'
        : 'Location not shared',
    };

    localStorage.setItem(
      'botanistUser',
      JSON.stringify(newUser)
    );

    localStorage.setItem('botanistLoggedIn', 'true');

    window.dispatchEvent(
      new Event('botanist-auth-change')
    );

    setSuccess('Account created successfully!');

    navigate('/');
  };

  // Switch Login / Sign Up
  const switchTab = (tab) => {
    setActiveTab(tab);
    setError('');
    setSuccess('');
  };

  return (
    <main className="auth-page">
      <section className="auth-card">

        {/* Brand */}
        <div className="auth-brand">
          <h1>BOTANIST</h1>
          <p>Your Personal Plant Care Companion</p>
        </div>

        {/* Login / Sign Up Tabs */}
        <div className="auth-tabs">
          <button
            type="button"
            className={
              isLogin ? 'auth-tab active' : 'auth-tab'
            }
            onClick={() => switchTab('login')}
          >
            Login
          </button>

          <button
            type="button"
            className={
              !isLogin ? 'auth-tab active' : 'auth-tab'
            }
            onClick={() => switchTab('signup')}
          >
            Sign Up
          </button>
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h2>
            {isLogin
              ? 'Welcome Back!'
              : 'Create Your Account'}
          </h2>

          <p>
            {isLogin
              ? 'Login to continue with BOTANIST'
              : 'Join BOTANIST and take care of your plants'}
          </p>
        </div>

        {/* Authentication Form */}
        <form
          onSubmit={isLogin ? handleLogin : handleSignup}
        >

          {/* Username */}
          {!isLogin && (
            <div className="auth-field">
              <label htmlFor="username">
                Username
              </label>

              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                required
              />
            </div>
          )}

          {/* Email */}
          <div className="auth-field">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          {/* Password */}
          <div className="auth-field">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          {/* Sign Up Additional Fields */}
          {!isLogin && (
            <>
              <div className="auth-field">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>

                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  required
                />
              </div>

              {/* Location Access */}
              <div className="auth-location">
                <label>Location Access</label>

                <button
                  type="button"
                  className="location-access-btn"
                  onClick={getLocation}
                >
                  {location
                    ? 'Location Granted'
                    : 'Allow Location Access'}
                </button>

                <p>{locationMessage}</p>
              </div>
            </>
          )}

          {/* Error */}
          {error && (
            <p className="auth-message error">
              {error}
            </p>
          )}

          {/* Success */}
          {success && (
            <p className="auth-message success">
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="auth-submit"
          >
            {isLogin ? 'Login' : 'Create Account'}
          </button>

        </form>

        {/* Switch Login / Sign Up */}
        <div className="auth-switch">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => switchTab('signup')}
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchTab('login')}
              >
                Login
              </button>
            </p>
          )}
        </div>

      </section>
    </main>
  );
}

export default Auth;
