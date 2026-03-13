import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchSingleData } from "../redux/slices/ProductSlice";
import { addToWhishList } from "../redux/slices/WhishlistSlice";
import { addToCart } from "../redux/slices/CartSlice";



const SinglePage = () => {
  const { id } = useParams();
  console.log(id);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSingleData(id));
  }, [id]);

  const { singleProduct } = useSelector((state) => state.ProductReducer);
  console.log(singleProduct);

  return (
    <>
      <div className="flex justify-center">
        <div className="w-1/2 shadow-2xl mb-3 p-4">
          <img className="w-120" src={singleProduct.thumbnail} alt="" />
          <div className="flex justify-between">
          <Link>  <button onClick={()=>dispatch(addToWhishList(singleProduct))} className="p-2 rounded-xl text-white bg-blue-600">
              Add to WishList
            </button></Link>{" "}
          <Link>  <button onClick={()=>dispatch(addToCart(singleProduct))}  className="p-2 rounded-xl text-white bg-green-600">
              Add to cart
            </button></Link>
          </div>
        </div>

        <div className="w-1/2 p-4">
          <h6 className="font-semibold">PID:{id}</h6>
          <h1 className="text-5xl font-bold">{singleProduct.title}</h1>
          <h3 className="text-red-500 text-2xl mt-1">$ 100.99</h3>
          <h4 className="text-lg mt-2">
            {" "}
            <span className="font-medium">
              {" "}
              Brand :{singleProduct.brand}
            </span>{" "}
            Velvet Touch
          </h4>
          <h4 className="mt-2">
            {" "}
            <span className="font-medium">
              Category :{singleProduct.category}
            </span>{" "}
            beauty
          </h4>
          <h4 className="mt-2">
            {" "}
            <span className="font-medium">
              Description :{singleProduct.description}
            </span>{" "}
            The Powder Canister is a finely milled setting powder designed{" "}
            <br /> to set makeup and control shine. With a lightweight and
            translucent formula,
            <br /> it provides a smooth and matte finish.
          </h4>
          <h4 className="font-medium mt-2">Client Reviews</h4>

          {singleProduct.reviews?.map((eachReview) => (
            <div className="mt-2 border-2 p-2">
              <h4>
                {" "}
                <span className="font-medium"> {eachReview.reviewerName}</span>
               {eachReview.comment}
              </h4>
              <h4>
                {" "}
                <span className="font-medium"></span>
                {eachReview.rating}⭐
              </h4>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SinglePage;
