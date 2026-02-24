import RestaurantCard from "./Restaurantcard";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";
import Nodata from "./Nodata";
import { filterData } from "../utils/helper";
import useOnline from "../utils/useOnline";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [filteredRestaurants, setAllFilteredRestaurants] = useState([]);

  const { user, setUser } = useContext(UserContext);

  useEffect(() => {
    restaurantData();
  }, []);

  const restaurantData = async () => {
    try {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await data.json();

      const resData =
        json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants || [];

      setAllRestaurants(resData);
      setAllFilteredRestaurants(resData);
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  // 🔥 Real-time filtering
  useEffect(() => {
    const data = filterData(searchText, allRestaurants);
    setAllFilteredRestaurants(data);
  }, [searchText, allRestaurants]);

  const isOnline = useOnline();

  if (!isOnline) {
    return <h1>🔴 Offline — Please check your internet connection</h1>;
  }

  if (allRestaurants.length === 0) return <Shimmer />;

  return (
    <>
      {/* 🔍 Search Section */}
      <div className="mt-2.5 mb-2.5 p-3 rounded-xl bg-pink-50">
        <input
          type="search"
          className="bg-white rounded-xl p-1 mr-1"
          placeholder="Search restaurants"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* 👤 Context Input */}
      <input
        type="text"
        placeholder="Enter the name"
        className="border border-amber-100 m-2 p-1"
        value={user?.names || ""}
        onChange={(e) =>
          setUser({
            ...user,
            names: e.target.value,
          })
        }
      />

      {/* 🍽️ Restaurant Cards */}
      {filteredRestaurants.length === 0 ? (
        <Nodata />
      ) : (
        <div className="flex flex-wrap">
          {filteredRestaurants.map((restaurant) => (
            <Link
              key={restaurant.info.id}
              to={`/restaurant/${restaurant.info.id}`}
              className="no-underline"
            >
              <RestaurantCard {...restaurant.info} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Body;