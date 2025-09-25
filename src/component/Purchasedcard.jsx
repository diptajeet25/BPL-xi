import React from 'react';

const Purchasedcard = ({player,handleRemove}) => {
    return (
        <div className='flex justify-between border-2 border-white w-[80%] mx-auto p-4 items-center my-2'>
            <div>
<div className='flex items-center gap-2'>
    <img src={player.player_image} alt="" className='w-[80px]'/>
    <div>
    <h1>{player.player_name}</h1>
    <p>{player.playing_role}</p>
    </div>
</div>
            </div>
            <div>
                <button onClick={()=>handleRemove(player)}>X</button>

            </div>
            
        </div>
    );
};

export default Purchasedcard;