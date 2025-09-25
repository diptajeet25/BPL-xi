import Navbar from './component/Navbar'
import './App.css'
import Banner from './component/Banner'
import Card from './component/Card'
import { Suspense, useState } from 'react'
import Selected from './component/Selected'
import { ToastContainer } from 'react-toastify';

const fetchFun = async () => {
  let player = await fetch('/player.json');
  return player.json();
}

const playerPromise=fetchFun();
function App() {

  const[toggle,settoggle]=useState(true);
  const[balance,setBalance]=useState(6000000);
const[purchasedPlayer,setpurchasedPlayer]=useState([]);

const handleRemove=(player)=>
{
 
  let remainPlayerCart=purchasedPlayer.filter(p=>p.player_name!==player.player_name)
  setpurchasedPlayer(remainPlayerCart);
  let cleanPrice = player.price.replace(/,/g, '');
  let newBalance=Number(balance) + Number(cleanPrice);
  setBalance(newBalance);
  
}
 
 
 
  return (
   
    <>
      <Navbar balance={balance}></Navbar>
      <Banner></Banner>
      <div className='flex justify-between items-center w-[99%] lg:w-[80%] mx-auto mt-6 mb-2 px-6'>
        <h1 className='text-xl lg:text-2xl'>{toggle?"Available Player":`Selected Player (${purchasedPlayer.length}/6)`}</h1>
        <div className='flex text-black'>
          <button className={`border-1 border-r-0 border-amber-200 p-1 lg:p-2 rounded-l-2xl ${toggle===true?"bg-[#E7FE29]":"bg-white"}`} onClick={()=> settoggle(true)}>Available</button>
          <button className={`border-1 border-l-0 border-amber-200 p-1 lg:p-2 rounded-r-2xl ${toggle===false?"bg-[#E7FE29]":"bg-white"}`} onClick={()=>settoggle(false)}>{`Selected (${purchasedPlayer.length})`}</button>
        </div>
    </div>

    {toggle ? (
      <Suspense>
        <Card playerPromise={playerPromise} balance={balance} setBalance={setBalance} purchasedPlayer={purchasedPlayer} setpurchasedPlayer={setpurchasedPlayer} ></Card>
      </Suspense>
    ) : (
      <Selected purchasedPlayer={purchasedPlayer} setpurchasedPlayer={setpurchasedPlayer} handleRemove={handleRemove} settoggle={settoggle} ></Selected>
    )}
    <ToastContainer></ToastContainer>
  </>
)

      

}

export default App
