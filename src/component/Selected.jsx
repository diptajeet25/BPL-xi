import React from 'react';
import Purchasedcard from './Purchasedcard';

const Selected = ({purchasedPlayer,handleRemove,settoggle}) => {
  
    return (
        <>
            {purchasedPlayer.map((player,i)=><Purchasedcard key={i} player={player} handleRemove={handleRemove}></Purchasedcard>)}

            <button onClick={()=>settoggle(true)} className='p-2 bg-[#E7FE29] text-black mx-16 my-8 rounded-2xl'>Add More Player</button>
            </>
        
    );
};

export default Selected;