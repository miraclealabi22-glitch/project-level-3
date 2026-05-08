import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const PollCard = ({ title, image, votes, delay, offset, brightness }) => (
  <div
    className="poll-card-mini"
    style={{
      marginTop: `${offset}px`,
      filter: `brightness(${brightness})`,
      animationDelay: `${delay}s`
    }}
  >
    <img
      src={image}
      alt={title}
      className="w-100 h-100 object-fit-cover"
      onError={(e) => {
        e.target.src = "https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=500";
      }}
    />
    <div className="card-overlay"></div>
    <div className="position-absolute bottom-0 start-0 p-3 w-100">
      <h3 className="text-white small fw-bold mb-1 lh-sm" style={{ fontSize: '13px' }}>{title}</h3>
      <div className="d-flex align-items-center gap-2">
        <div className="progress flex-grow-1" style={{ height: '3px', background: 'rgba(255,255,255,0.2)' }}>
          <div className="progress-bar" style={{ width: `${votes}%`, background: 'var(--primary-accent)' }}></div>
        </div>
        <span className="text-white-50" style={{ fontSize: '9px' }}>{votes}%</span>
      </div>
    </div>
  </div>
);

const Login = () => {
  const pollData = [
    { id: 1, title: "Messi vs Ronaldo — Who is the GOAT?", image: "https://media.gq-magazine.co.uk/photos/637cf20eef2a956ccb37dcf3/master/pass/Messi-&-Ronaldo.jpeg", votes: 65, brightness: 1 },
    { id: 2, title: "iPhone vs Android — What are you choosing?", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyi3fxB0fdSVrNPao5T7P4eQ30IdXoU7Lh7g&s", votes: 52, brightness: 0.9 },
    { id: 3, title: "Afrobeats vs Hip-Hop — Which wins?", image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=500", votes: 48, brightness: 1.1 },
    { id: 4, title: "PS5 vs Xbox — Best console?", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=500", votes: 72, brightness: 0.8 },
    { id: 5, title: "Netflix vs YouTube — Where do you spend time?", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=500", votes: 58, brightness: 1 },
    { id: 6, title: "Davido vs Wizkid — Who is bigger?", image: "https://dailypost.ng/wp-content/uploads/2023/01/Davido-and-Wizkid-750x431-1-1440x720-1-1440x720-1.jpg", votes: 50, brightness: 0.95 },
    { id: 7, title: "AI vs Humans — Who wins the future?", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=500", votes: 41, brightness: 1 },
    { id: 8, title: "TikTok vs Instagram — Which is better?", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=500", votes: 63, brightness: 0.85 },
    { id: 9, title: "Drake vs Kendrick — Better artist?", image: "https://www.hollywoodreporter.com/wp-content/uploads/2024/05/Drake-and-Kendrick-Lamar-Split-Getty-H-2024.jpg?w=1296&h=730&crop=1", votes: 45, brightness: 1 },
    { id: 10, title: "Spotify vs Apple Music — Better UI?", image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=500", votes: 59, brightness: 0.9 },
    { id: 11, title: "Premier League vs La Liga — Best football?", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=500", votes: 74, brightness: 1.1 },
    { id: 12, title: "Marvel vs DC — Best Universe?", image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=500", votes: 68, brightness: 0.8 },
    { id: 13, title: "Work from Home vs Office?", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=500", votes: 55, brightness: 1 },
    { id: 14, title: "Sneakers vs Formals — Daily choice?", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=500", votes: 82, brightness: 0.95 },
    { id: 15, title: "Metaverse vs Reality?", image: "https://images.unsplash.com/photo-1626379953822-baec19c3bbcd?q=80&w=500", votes: 29, brightness: 0.85 },
    { id: 16, title: "Tesla vs Ferrari — Luxury?", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=500", votes: 44, brightness: 1 },
    { id: 17, title: "Coffee vs Tea — Morning ritual?", image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=500", votes: 61, brightness: 0.9 },
    { id: 18, title: "Burger vs Pizza — Best cheat meal?", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500", votes: 57, brightness: 1.1 },
    { id: 19, title: "Summer vs Winter — Best vibe?", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500", votes: 49, brightness: 0.8 },
    { id: 20, title: "Night Owl vs Early Bird?", image: "https://images.unsplash.com/photo-1500622391670-59b8a8751d95?q=80&w=500", votes: 38, brightness: 0.95 },
  ];

  // Distribute cards into 3 distinct sets and triple them for seamless looping
  const col1 = [...pollData].sort(() => Math.random() - 0.5);
  const col2 = [...pollData].sort(() => Math.random() - 0.5);
  const col3 = [...pollData].sort(() => Math.random() - 0.5);

  const tripleCol1 = [...col1, ...col1, ...col1];
  const tripleCol2 = [...col2, ...col2, ...col2];
  const tripleCol3 = [...col3, ...col3, ...col3];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.')
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3000/user/login', { email, password })
      console.log(res);
      if (res.data.success===true){
        setEmail('');
        setPassword('');
        setError('');
console.log(res);

        localStorage.setItem('token', res.data.token);
        navigate('/dashboard');
      }
    
      
    }
    catch (err) {
      console.error('login error',err);
      console.log(err.response);
      
      if(err.response){
        const message = err.response.data.message || 'Login failed. Please try again.';

      }
      if(err.response && err.response.status === 401){
        alert('usernot found')
      }
      else if(err.request){
        alert('Server did not respond. Please try again later.')
      }
      
    }
   
    finally {
    setLoading(false);
    }
  }
    return (
    <div className="auth-split-wrapper">
        {/* Left Side: Animated Cards */}
        <div className="auth-visual-side d-none d-lg-block">
          <div className="slanted-container">
            <div className="column column-slow">
              <div className="card-stack">
                {tripleCol1.map((card, i) => (
                  <PollCard key={`c1-${i}`} {...card} offset={i % 2 === 0 ? -10 : -30} />
                ))}
              </div>
            </div>
            <div className="column column-medium">
              <div className="card-stack">
                {tripleCol2.map((card, i) => (
                  <PollCard key={`c2-${i}`} {...card} offset={i % 3 === 0 ? -25 : -15} />
                ))}
              </div>
            </div>
            <div className="column column-fast">
              <div className="card-stack">
                {tripleCol3.map((card, i) => (
                  <PollCard key={`c3-${i}`} {...card} offset={i % 2 === 0 ? -20 : -10} />
                ))}
              </div>
            </div>
          </div>
          <div className="top-bottom-blend"></div>
          <div className="right-blend-gradient"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="auth-form-side-cinematic">
          <div className="auth-glass-container animate-fade-in">
            <div className="text-center mb-5">
              <h2 className="text-white fw-black display-5 mb-2">Welcome Back</h2>
              <p className="text-secondary small">Enter your details to access your account</p>
            </div>

            <form onSubmit={handleLogin} method='post' >
              <div className="mb-4">
                <label className="form-label text-white small fw-bold mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                  }}
                  className="form-control auth-input"
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <label className="form-label text-white small fw-bold m-0">Password</label>


                  <Link to="#" className="text-decoration-none small fw-bold" style={{ color: 'var(--primary-accent)', fontSize: '12px' }}>
                    Forgot Password?
                  </Link>
                </div>
                <input
                  type="password"
                  className="form-control auth-input"
                  placeholder="••••••••"
                  value={password}
                   onChange={(e) => {
                    setPassword(e.target.value)
                  }}
                  required
                />
              </div>

              <div className="mb-5">
                <div className="form-check custom-checkbox">
                  <input className="form-check-input bg-transparent border-secondary shadow-none" type="checkbox" id="remember" />
                  <label className="form-check-label text-secondary small" htmlFor="remember">
                    Keep me logged in
                  </label>
                </div>
lo              </div>

              <button type="submit" className="btn btn-auth-primary w-100 mb-4 shadow-lg">
                Sign In
              </button>

              <div className="text-center mt-4">
                <p className="text-secondary small">
                  New to Pollify?{' '}
                  <Link to="/register" className="text-white fw-bold text-decoration-none hover-text-primary transition-all">
                    Create an account
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  export default Login;



