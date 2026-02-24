import { useEffect, useState,useContext } from "react"
import { Link } from "react-router-dom"
import useOnline from "../utils/useOnline"
import UserContext from "../utils/UserContext"
import ThemeContext from "../utils/ThemeContext"
import { useSelector } from "react-redux"
const Title = () =>(
    <img alt = "Food villa" 
    src= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3CWO6UTjUOHN6nVKGt99e9qvStd0CNVHKMZStmO4wQw&s" 
    className = "h-24 p-2.5" />
)
const Header = ()=>{
    const [isLoggedIn, setLoggedIn] = useState(false)
    const {theme, toggleTheme} = useContext(ThemeContext)
    const CartItems  = useSelector((store)=>store.Cart.items)
    // useEffect(()=>{
    //     console.log("Useeffect called ")
    // },[])
    const isOnline = useOnline()
    const {user} = useContext(UserContext)
    return (
       <>
       <div className={`flex justify-between shadow-md rounded-lg
      ${theme === "dark" ? "bg-black text-white" : "bg-pink-50 text-black"}`}>
        <div>{Title()}</div>
       <span
       className={`px-3 py-10 rounded-full text-sm font-semibold
       ${isOnline ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
       {isOnline ? "🟢 Online" : "🔴 Offline"}
       </span>
       <h3>{user.names}</h3>
       <button onClick = {toggleTheme} className="cursor-pointer">{theme === "light"? "🌙" : "🌕" }</button>
        <div className="nav-items">
            <ul className="flex py-10">
                <Link to="/" > <li className="px-2.5">Home</li></Link>
                <Link to ="/about"><li className="px-2.5">About us</li></Link>
                <Link to = "/cart"><li className="px-2.5 cursor-pointer">Cart - {CartItems.length}</li></Link>
                <Link to = "/contact"><li className="px-2.5">Contact us</li></Link>
                <Link to ="/instamart"><li className="px-2.5">Instamart</li></Link>
                {isLoggedIn? (<button className = "p-2 m-2" onClick={()=>setLoggedIn(false)}>Logout</button>) : (<button onClick={()=>setLoggedIn(true)} className="px-2.5">Login</button>)}
            </ul>
        </div>
        </div>
       
       </>
    )
}

export default Header