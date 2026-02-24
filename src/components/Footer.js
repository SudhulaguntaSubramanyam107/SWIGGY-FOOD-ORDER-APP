// import { useContext } from "react"
// import Contact from "./Contact"
// import UserContext from "../utils/UserContext"
// const Footer = () =>{
//     const {user} = useContext(UserContext)
//     return (
//         <>
//         <div> Footer section </div>
//         <h2>{user.names}</h2>
//         <h3>{user.email}</h3>
//         </>
        
//     )
// }  

// export default Footer
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white">FoodVilla</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Delivering delicious food to your doorstep with love, speed,
            and safety.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Terms of Service</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Refund Policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Newsletter</h3>
          <p className="text-sm mb-3">
            Subscribe to get latest updates & offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md text-gray-800 outline-none"
            />
            <button className="bg-orange-500 px-4 py-2 rounded-r-md text-white font-medium hover:bg-orange-600">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 py-4 text-center text-sm">The Site is developed     by Subramanyam
        © {new Date().getFullYear()} FoodVilla. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
