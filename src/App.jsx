import { BrowserRouter,Link,Route,Routes } from 'react-router-dom'
import Home from "./pages/Home"
import Features from "./pages/Features"
import Community from "./pages/Community"
import Blog from "./pages/Blog"
import Nav from "./components/Nav"


import './App.css'

function App(){
  return (
    <>
      
      <BrowserRouter>
        <header>
          <div id='he1'>
            <img id='im' src="https://react-dom-project-alpha.vercel.app/images/logo.svg" alt="" height={20} width={30} />
            <h2>Nexcent</h2>
            <Nav/>
          </div>
          <button id="bu">Register Now</button>
        </header>
          
        <Routes>
            <Route path='/Home' element={<Home/>}/>
            <Route path='/Features' element={<Features/>}/>
            <Route path='/Community' element={<Community/>}/>
            <Route path='/Blog' element={<Blog/>}/>
            <Route path='/' element={<Home/>}/>
        </Routes>
      </BrowserRouter>
        
      

      <footer>
            <div id='fo1'>
              <img id='im1' src="https://react-dom-project-alpha.vercel.app/images/logo.svg" alt="" height={30} width={40} />
              <h3>Nexcent</h3>
              <p>Copyright © 2020 Landify UI Kit.</p>
              <p> All rights reserved</p>

            </div>
            <div id='fo2'>
              <h3>Company</h3>
              <p>About us</p>
              <p>Blog</p>
              <p>Contact us</p>
              <p>Pricing</p>
              <p>Testimonials</p>

            </div>
            <div id='fo3'>
              <h3>Support</h3>
              <p>Help center</p>
              <p>Terms of service</p>
              <p>Legal</p>
              <p>Privacy policy</p>
              <p>Status</p>
            </div>
            <div id='fo4'>
              <h3>Stay up to date</h3>
              
            </div>

          </footer>



    </>
  )
}

export default App
