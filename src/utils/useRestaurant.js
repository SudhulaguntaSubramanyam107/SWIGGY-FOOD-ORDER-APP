import { useState, useEffect } from "react";
import { restaurantMenuData } from "../Constants";
const useRestaurant = (resId)=>{
    const [restaurant,setRestaurant] = useState(null)
    // console.log(restaurant)
     useEffect(() => {
        const matchedRestaurant = restaurantMenuData.find(
          (res) => res.info.id === resId
        );
        setRestaurant(matchedRestaurant);
      }, [resId]);
    return restaurant
}
export default useRestaurant