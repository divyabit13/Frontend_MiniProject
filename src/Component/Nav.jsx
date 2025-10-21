import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Nav() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  // Listen for storage changes (login/logout in other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      setIsLoggedIn(!!token);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    setIsLoggedIn(false); // just update the nav
  };

  return (
    <div className='navigation'>
      <div className='title'>
        <img src="/box.svg" width={50} height={50} className='iconShop' />
        <h2 className='title2'>GiftCraft</h2>
      </div>

      <div className='Nav-bar'>
        <button onClick={() => navigate('/')} className="nav1">Home</button>
        <button onClick={() => navigate('/about')} className="nav2">About</button>
        <button onClick={() => navigate('/contact')} className="nav3">Contact</button>
      </div>

      <div className='end'>
        <img
          src="/saved-items.png"
          width={30}
          height={30}
          onClick={() => navigate('/saved-items')}
          style={{ cursor: 'pointer', marginLeft: '15px' }}
          alt="Saved Items"
        />
        <img
          src="/shopping-cart.png"
          width={40}
          height={40}
          onClick={() => navigate('/cart')}
          style={{ cursor: 'pointer', marginLeft: '10px' }}
          alt="Cart"
        />

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            style={{ marginLeft: '10px' }}
            className='btn1'
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='btn1'
            style={{ marginLeft: '10px' }}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}

export default Nav;
