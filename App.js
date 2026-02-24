import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { useEffect } from "react";
import Header from "./src/components/Header";
import Footer from "./src/components/Footer";
import Body from "./src/components/Body";
import { createBrowserRouter, RouterProvider,Outlet } from "react-router-dom";
import About from "./src/components/About";
import Contact from "./src/components/Contact"
import Error from "./src/components/Error";
import RestaurantMenus from "./src/components/RestaurantMenus";
import Profile from "./src/components/Profile";
import { lazy,Suspense } from "react";
import UserContext from "./src/utils/UserContext";
import { useState } from "react";
import ThemeContext from "./src/utils/ThemeContext";
import Cart from "./src/components/Cart";
import Store from "./src/utils/Store";
import { Provider } from "react-redux";
const Instamart = lazy(()=> import("/src/components/Instamart"))

const AppLayout = () =>{
    const [user, setUser] = useState({names : "Subbu", email : "Subbu123@gmail.com"})
    const [theme,setTheme] = useState("light")
    const toggleTheme = ()=>{
        setTheme(prev => (prev === "light"?"dark":"light"))
    }
    return (
        <>
            <Provider store = {Store}>
            <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <UserContext.Provider value={{ user, setUser }}>

            <div
                className={`min-h-screen flex flex-col
                ${theme === "dark" ? "bg-black text-cyan-900" : "bg-white text-black"}`}>
                <Header />
                <main className="flex-1">
                <Outlet />
                </main>
                <Footer />
                </div>
                </UserContext.Provider>
            </ThemeContext.Provider>
            </Provider>
            </>
    )
    
}
 const appRouter = createBrowserRouter([
        {
         path : "/",
         element:<AppLayout/>,
         errorElement:<Error/>,
         children : [{
                path: "contact",
                element : <Contact/>
         },{
                path : "about",
                element: <About/>,
                children:[
                    {
                        path : "profile",
                        element : <Profile/>
                    }
                ]
         },
         {
               index: "/", 
               element:<Body  User = {{email : "subbu@123@gmail.com", name : "Subbu"}}/>
         },
         {
               path : "/restaurant/:resId",
               element :<RestaurantMenus/>

         },
          {
               path : "/instamart",
               element :<Suspense fallback = {<h1>Loading.......</h1>}><Instamart/></Suspense>

         },
         {
               path : "/cart",
               element :<Suspense fallback = {<h1>Loading.......</h1>}><Cart/></Suspense>

         }
        ]
        },
    ])
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider   router = {appRouter}/>);
