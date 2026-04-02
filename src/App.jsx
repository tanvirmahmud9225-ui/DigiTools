import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Products from './components/Products'
import Carts from './components/Carts'
import DigitalTools from './components/DigitalTools'
import Banner from './components/Banner'
import GetStarted from './components/GetStarted'
import Pricing from './components/Pricing'
import Footer from './components/Footer'
import Rating from './components/Rating'
import WorkFlow from './components/WorkFlow'



const fetchData = async () => {
  const res = await fetch("/data.json")
  return res.json()
}
const promiseData = fetchData();




function App() {

  const [tab, setTab] = useState('product');
  const [carts, setCarts] = useState([]);

  return (


    <>
      <NavBar carts={carts} setCarts={setCarts} tab={tab} setTab={setTab} />

      <Banner />
      <Rating />


      <DigitalTools
        carts={carts}
        tab={tab}
        setTab={setTab}
      />

      {
        tab === 'product' ?
          <Products
            tab={tab}
            setTab={setTab}
            promiseData={promiseData}
            carts={carts}
            setCarts={setCarts}
          />
          :
          <Carts
            carts={carts}
            setCarts={setCarts}
          />

      }
      <GetStarted />
      <Pricing />
      <WorkFlow/>
      <Footer />


    </>
  )
}

export default App
