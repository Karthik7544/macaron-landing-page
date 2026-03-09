import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

import React from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Flavours from './components/Flavors'
import Craft from './components/Craft'
import FC from './components/FC'
import About from './components/About'
import CTA from './components/CTA'
import Footer from './components/Footer'
// import Cursor from './components/Cursor'

const App = () => {
    return (
        <main>
            {/* <Cursor /> */}
        
            <Navbar />
            <Hero />
            <Flavours />
            <Craft />
            <FC />
            <About />
            <CTA />
            <Footer />

        </main>
    )
}

export default App
