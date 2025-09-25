import React from 'react';
import '../index.css'
import logo from '../assets/logo.png'
import dollar from '../assets/dollar-1.png'

const Navbar = ({balance}) => {
    return (
        <>
                 <div className="navbar text-black w-[70%] mx-auto my-1 bg-white shadow-sm px-4">
  <div className="flex-1">
    <a className="text-xl"><img src={logo} alt="" /></a>
  </div>
  <div className="flex justify-center items-center gap-1 text-md bg-gray-100 px-4 py-2">
    <h1>{balance}</h1>
    <img src={dollar} alt="" />
  </div>
</div>
        </>
    );
};

export default Navbar;