import React, { useEffect } from "react";
import { fetchData } from "../redux/slices/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import { Link } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  const { allProducts, error, loading } = useSelector(
    (state) => state.ProductReducer,
  );
  console.log(allProducts);
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div>
          {allProducts?.length > 0 ? (
            <div className="grid grid-cols-4">
              {allProducts.map((eachProduct) => (
                <div className="text-center shadow-2xl w-70 m-2 border-rounded ">
                  <img className="w-65" src={eachProduct.thumbnail} alt="" />
                  <h1 className="font-medium text-xl">{eachProduct.title}</h1>

                  <Link to={`/${eachProduct.id}/singlepage`}>
                    {" "}
                    <button className="bg-black text-white p-1 m-2 border-2 font-semibold">
                      View more
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            "no products found"
          )}
        </div>
      )}
    </>
  );
};

export default Home;
