import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { restaurantMenuData } from "../Constants";
import { IMG_URL_CDN } from "../Constants";
import useRestaurant from "../utils/useRestaurant";
import useOnline from "../utils/useOnline";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../utils/CartSlice";
const RestaurantMenus = () => {
  const { resId } = useParams();
  const restaurant = useRestaurant(resId)
  const isonline = useOnline()
  const dispatch = useDispatch()
  const CartItems = useSelector((store)=>store.Cart.items)
  const handleItem = (data)=>{
    dispatch(addItem(data))
  }
  const resDataInfo = restaurantMenuData.find((item)=>item.info.id === resId)
  if (!restaurant) {
    return <h2>Restaurant not found</h2>;
  }
  if(!isonline){
    return <h1>🔴 Offline Please check yur internet connectivity </h1>
  }
  
  return (
    <div className="w-52 m-2 bg-pink-50 p-3">
      <img src= {IMG_URL_CDN + restaurant?.info?.cloudinaryImageId} alt ={restaurant?.info?.name} className="menu-img"/>
      <h1 className="font-bold">{restaurant.info.name}</h1>
      <p>{restaurant.info.city}</p>
      <p>{restaurant.info.slugs.restaurant}</p>
      <button className="bg-green-200 rounded-r-md cursor-pointer"onClick={()=>handleItem(resDataInfo.info)}>AddItem</button>
    </div>
  );
};

export default RestaurantMenus;
