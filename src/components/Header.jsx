import React from "react";
import { FaShoppingBag } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";



const Header = () => {

 const {cartData} =useSelector((state)=>state.CartReducer)

  const {whishlistData} = useSelector((state)=>state.WhishlistReducer)
  return (
    <>
      <div className="bg-blue-800 h-18 flex justify-between">
        <div className="flex items-center font-bold text-3xl ms-13 gap-1">
          <h1 className="text-white" >
            <FaShoppingBag />
          </h1>
          <h1 className="text-white">Dummy Cart</h1>
        </div>

        <div className="flex justify-center gap-9 items-center">
          <div>
            <input className="bg-white p-1 rounded-4xl"
              type="text"
              placeholder="Search products here..."
              name=""
              id=""
            />
          </div>
          <div className="flex font-bold text-xl gap-2" >
            <h4 className="mt-1 text-red-600">
              {" "}
              <FaShoppingBag />
            </h4>
            <Link to={'/whishlist'}> <h3 className="text-white">WishList</h3></Link>
            <h3>{whishlistData.length}</h3>
          </div>
          <div className="flex font-bold text-xl mr-19 gap-2">
            <h4 className="mt-1 text-green-700">
              <FaCartArrowDown />{" "}
            </h4>
           <Link to={'/addcart'}> <h3 className="text-white">Cart</h3></Link>
            <h3>{cartData.length}</h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;