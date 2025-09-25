import React from 'react';
import BannerImg from '../assets/bg-shadow.png';
import BannerLogo from '../assets/banner-main.png';

const Banner = () => {
  return (
    <div
      className="h-[500px] my-4 flex flex-col w-[95%] lg:w-[80%] mx-auto bg-cover bg-center  gap-4 items-center justify-center"
      style={{ backgroundImage: `url(${BannerImg})` }}
    >
      <img src={BannerLogo} alt="Banner Logo" className="w-64" />
      <h1 className='text-xl lg:text-3xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
      <h2 className='text-sm lg:text-xl'>Beyond Boundaries Beyond Limits</h2>
      <button className='bg-white rounded-2xl px-2 text-black py-2'>Claim Free Credit</button>
    </div>
  );
};

export default Banner;
