import './App.css';
import {Routes, Route, Navigate} from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import { useState } from 'react';


function App() {
  return (
    <div className="App">
      <Navbar/>

      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='*' element={<Navigate to="/login"/>}/>
      </Routes>

    </div>
  );
}

export default App;
