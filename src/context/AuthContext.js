import React, { createContext, useState, useContext } from 'react';
import api from '../api';

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(()=>{
    const raw = localStorage.getItem('shop_user');
    return raw ? JSON.parse(raw) : null;
  });

  async function login(creds){
    const apiUrl = process.env.REACT_APP_API_URL;
    if(apiUrl){
      try{
        const res = await api.post('/users/login', creds);
        if(res.token){
          localStorage.setItem('shop_token', res.token);
        }
        // store minimal user info
        localStorage.setItem('shop_user', JSON.stringify({ email: creds.email }));
        setUser({ email: creds.email });
        return res;
      }catch(err){
        console.error('API login failed, falling back to local', err);
      }
    }
    // fallback (mock)
    localStorage.setItem('shop_user', JSON.stringify({ firstName: creds.firstName || 'User', email: creds.email }));
    setUser({ firstName: creds.firstName || 'User', email: creds.email });
    return { user };
  }

  function logout(){
    setUser(null);
    localStorage.removeItem('shop_user');
    localStorage.removeItem('shop_token');
  }

  async function register(creds){
    const apiUrl = process.env.REACT_APP_API_URL;
    if(apiUrl){
      try{
        const res = await api.post('/users/register', creds);
        if(res.token){
          localStorage.setItem('shop_token', res.token);
        }
        const userPayload = res.user || { email: creds.email, firstName: creds.firstName };
        localStorage.setItem('shop_user', JSON.stringify(userPayload));
        setUser(userPayload);
        return res;
      }catch(err){
        throw err;
      }
    }
    // fallback
    localStorage.setItem('shop_user', JSON.stringify({ firstName: creds.firstName || 'User', email: creds.email }));
    setUser({ firstName: creds.firstName || 'User', email: creds.email });
    return { user };
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext);
}

export default AuthContext;
