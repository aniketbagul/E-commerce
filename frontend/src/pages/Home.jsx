import React from 'react'
import Hero from '../components/Hero.jsx'
import Popular from '../components/Popular.jsx'
import Offer from '../components/Offer.jsx'
import NewCollections from '../components/NewCollections.jsx'
import NewLetter from '../components/NewLetter.jsx'

const Home = () => {
  return (
    <>
    
     <Hero />
     <Popular />
     <Offer />
     <NewCollections />
     <NewLetter />
    </>
  )
}

export default Home