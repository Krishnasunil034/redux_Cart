import React from "react";
import { BiShoppingBag } from "react-icons/bi";
import { MdOutlineShoppingBag } from "react-icons/md";
import { FaCartArrowDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { removeWhishList } from "../redux/slices/WhishlistSlice";
import { addToCart } from "../redux/slices/CartSlice";


const WhishList = () => {
  
  const { whishlistData } = useSelector((state) => state.WhishlistReducer);
  console.log(whishlistData);

  const dispatch = useDispatch();

  return (
    <>
      <h1 className="text-red-600 text-4xl font-bold">my whishlist</h1>
      {whishlistData?.length > 0 ? (
        <div className="grid grid-cols-4">
          {whishlistData?.map((eachProduct) => (
            <div className="text-center shadow-2xl w-70 m-2 border-rounded ">
              <img className="w-65" src={eachProduct.thumbnail} alt="" />
              <p>{eachProduct.title}</p>
              <div className="flex justify-evenly">
                <div>
                  <button onClick={()=>dispatch(removeWhishList(eachProduct.id))}>
                    <MdOutlineShoppingBag />
                  </button>
                </div>
                <div>
              <button onClick={()=>dispatch(addToCart(eachProduct))}>    <FaCartArrowDown /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        "no product is added"
      )}
    </>
  );
};

export default WhishList;
