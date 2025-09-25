import React, { useState } from 'react';
import UserImg from '../assets/user-1.png';
import flag from '../assets/report-1.png';
import { toast } from 'react-toastify';



const SingleCard = ({ player,balance,setBalance,purchasedPlayer,setpurchasedPlayer}) => {
  const[isSelected,setIsSelected]=useState(false);


  const handleClick=(player)=>
  {
    if(purchasedPlayer.length>=6)
    {
      toast("6 Player already selected..")
      return;
    }
    let cleanPrice = player.price.replace(/,/g, '');
    if(cleanPrice<=balance)
    {
    
    setIsSelected(true);
    
    let remainBalance = Number(balance) - Number(cleanPrice);
   
    setBalance(remainBalance);

    setpurchasedPlayer([...purchasedPlayer,player]);
    toast(`${player.player_name} is Selected`)
    
    }
    else
    {
      toast("You don't have enough Coin")
    }
  }
  return (
    <div className="border-2 border-red-500 p-4 bg-white rounded-2xl">
      
      <img
        className="w-[90%] h-[350px] mx-auto"
        src={player.player_image}
        alt={player.player_name}
      />

    
      <div className="flex my-2 gap-1 items-center">
        <img src={UserImg} alt="user" />
        <h1 className="text-xl font-bold">{player.player_name}</h1>
      </div>

     
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          <img src={flag} alt="flag" />
          <h2 className="text-xl">{player.player_country}</h2>
        </div>
        <button className="px-2 py-1 border rounded">
          {player.playing_role}
        </button>
      </div>

      <hr className="my-2" />

     
      <div className="flex justify-between mt-2">
        <h1>Rating</h1>
        <h1>{player.rating}</h1>
      </div>

     
      <div className="flex justify-between font-bold">
        <h1>{player.bating_style}</h1>
        <h1>{player.bowling_style}</h1>
      </div>

     
      <div className="flex justify-between mt-2">
        <div className="flex gap-1 font-bold">
          <h1>Price:</h1>
          <h1>{player.price}</h1>
        </div>
        <button disabled={isSelected} onClick={()=>handleClick(player)} className="bg-gray-100 border border-black p-2 rounded-2xl">{isSelected?"Selected":"Choose a Player"}</button>
      </div>
    </div>
  );
};

export default SingleCard;
