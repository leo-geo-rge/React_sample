import { BrowserRouter,Link,Route,Routes } from "react-router-dom";
    
    
function Nav(){
    return(
        
            <nav id='Nav'>
                <div id='l1'>
                <Link to='/Home'>Home</Link>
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
                <div id='l1'>
                <Link to='/'>Pricing</Link>
                </div>
            </nav>
          
    )
}
export default Nav;