import { BrowserRouter,Link,Route,Routes } from 'react-router-dom'
import Home from "./pages/Home"
import Features from "./pages/Features"
import Community from "./pages/Community"
import Blog from "./pages/Blog"


import './App.css'

function App(){
  return (
    <>
      <header>
        <h2>Nexcent</h2>
        <BrowserRouter>
          <nav id='Nav'>
            <div id='l1'>
            <Link to='/' >Home</Link>
            </div>
            <div id='l1'>
            <Link to='/Features' >Features</Link>
            </div>
            <div id='l1'>
            <Link to='/Community' >Community</Link>
            </div>
            <div id='l1'>
            <Link to='/Blog' >Blog</Link>
            </div>
          </nav>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/Features' element={<Features/>}/>
            <Route path='/Community' element={<Community/>}/>
            <Route path='/Blog' element={<Blog/>}/>
          </Routes>
        </BrowserRouter>
          
      </header>

      <footer>
            <div>
              <h3>Nexcent</h3>
              <p>Copyright © 2020 Landify UI Kit. All rights reserved</p>

            </div>
            <div>
              <h3>Company</h3>
              <p>About us</p>
              <p>Blog</p>
              <p>Contact us</p>
              <p>Pricing</p>
              <p>Testimonials</p>

            </div>
            <div>
              <h3>Support</h3>
              <p>Help center</p>
              <p>Terms of service</p>
              <p>Legal</p>
              <p>Privacy policy</p>
              <p>Status</p>
            </div>
            <div>
              <h3>Stay up to date</h3>
              
            </div>

          </footer>



    </>
  )
}

export default App
