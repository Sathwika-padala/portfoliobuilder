import React,{createContext,useContext,useState} from 'react';
import axios from 'axios';
const AuthContext = createContext(null);
const API = process.env.REACT_APP_API_URL||'http://localhost:5000/api';

export const AuthProvider=({children})=>{
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('pf_user'))||null}catch{return null}});

  const login=async(creds)=>{
    const {data}=await axios.post(`${API}/auth/login`,creds);
    localStorage.setItem('pf_user',JSON.stringify(data));
    setUser(data); return data;
  };
  const register=async(payload)=>{
    const {data}=await axios.post(`${API}/auth/register`,payload);
    localStorage.setItem('pf_user',JSON.stringify(data));
    setUser(data); return data;
  };
  const logout=()=>{localStorage.removeItem('pf_user');setUser(null)};
  const updateUser=(u)=>{const merged={...user,...u};localStorage.setItem('pf_user',JSON.stringify(merged));setUser(merged)};

  return <AuthContext.Provider value={{user,login,register,logout,updateUser}}>{children}</AuthContext.Provider>;
};
export const useAuth=()=>useContext(AuthContext);
