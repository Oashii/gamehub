import React, { use } from 'react';
import { NavLink } from 'react-router';
import {AuthContext} from "../provider/AuthProvider";
import csIcon from '../assets/csIcon.png'

const Header = () => {
  const{user, logOut}  = use(AuthContext);
  const handleLogOut = ()=> {
    logOut().then(()=>{
      alert("Logged Out!")
    })
    .catch(()=>{
      
    })
  };

    return (
         <nav className="flex justify-between items-center p-5 bg-gray-800 text-white">
      <NavLink to="/">
          
        <h1 className="text-2xl font-bold">GameHub</h1>
      </NavLink>

      <div className='hidden md:block'>

      <div className="flex gap-6">
        
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'text-cyan-400 font-bold underline' : 'hover:text-cyan-300'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/games"
          className={({ isActive }) =>
            isActive ? 'text-cyan-400 font-bold underline' : 'hover:text-cyan-300'
          }
        >
          Games
        </NavLink>
      </div>

      </div>
      
      {/* login logout toggle */}

          <div className='flex gap-2 items-center'>
          <NavLink to='/profile'>
          <img src={`${user ? user.photoURL : csIcon}`} alt="profile photo" className='max-h-15 rounded-full'/>
        </NavLink>

     {
      user ? 
       
        
        <button onClick={handleLogOut} className='btn btn-info text-white'>LogOut</button> 
       
       : 
       <div className='flex gap-3'>
        <NavLink to='/login'>
       <button className='btn btn-info text-white'>LogIn</button>
      </NavLink>

        <NavLink to='/register'>
       <button className='btn btn-info text-white'>Register</button>
      </NavLink>
       </div>
     }
     </div>

    </nav>
    );
};

export default Header;