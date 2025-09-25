import { use } from 'react';
import Singlecard from './Singlecard.jsx';

const Card = ({ playerPromise,balance,setBalance,purchasedPlayer,setpurchasedPlayer}) => {
  const playerList = use(playerPromise);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 text-black gap-4 p-16 py-2">
    {playerList.map((player,i)=> (<Singlecard key={i} player={player} balance={balance} purchasedPlayer={purchasedPlayer} setpurchasedPlayer={setpurchasedPlayer} setBalance={setBalance}></Singlecard>))}

    </div>
  );
};

export default Card;
