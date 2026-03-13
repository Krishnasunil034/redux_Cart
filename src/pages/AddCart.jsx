import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, emptyCart, reduceQuantity, removeItem } from "../redux/slices/CartSlice";

const AddCart = () => {
  const { cartData } = useSelector((state) => state.CartReducer);

  const [total,setTotal]=useState(0)

  useEffect(()=>{
    let totalAmt =cartData.reduce((acc,curr)=>acc+curr.totalPrice,0)
    setTotal(totalAmt)
  },[cartData])

  const dispatch = useDispatch();

  return (
    <>
      <div className="grid grid-cols-[5fr_2fr]">
        <div>
          {/* <!-- component --> */}
          <div className="max-w-[ 720px] mx-auto">
            <div className="block mb-4 mx-auto border-b border-slate-300 pb-2 max-w-[ 360px]"></div>

            <div className="w-full flex justify-between items-center mb-3 mt-12 pl-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Shopping Cart
                </h3>
                <p className="text-slate-500">Review your selected items.</p>
              </div>
              <div className="mx-3">
                <div className="w-full max-w-sm min-w-[ 200px] relative"></div>
              </div>
            </div>

            <div className="relative flex flex-col w-full h-full overflow-scroll text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
              {cartData.length > 0 ? (
                <table className="w-full text-left table-auto min-w-max">
                  <thead>
                    <tr className="border-b border-slate-300 bg-slate-50">
                      <th className="p-4 text-sm font-normal leading-none text-slate-500">
                        #
                      </th>

                      <th className="p-4 text-sm font-normal leading-none text-slate-500">
                        Name
                      </th>
                      <th className="p-4 text-sm font-normal leading-none text-slate-500">
                        Product
                      </th>
                      <th className="p-4 text-sm font-normal leading-none text-slate-500">
                        Quantity
                      </th>
                      <th className="p-4 text-sm font-normal leading-none text-slate-500">
                        Price per Item
                      </th>

                      <th className="p-4 text-sm font-normal leading-none text-slate-500"></th>
                    </tr>
                  </thead>
                  {cartData?.map((eachData, index) => (
                    <tbody>
                      <tr className="hover:bg-slate-50">
                        <td className="p-4 border-b border-slate-200 py-5">
                          <p className="block font-semibold text-sm text-slate-800">
                            {index + 1}
                          </p>
                        </td>

                        <td className="p-4 border-b border-slate-200 py-5">
                          <p className="block font-semibold text-sm text-slate-800">
                            {eachData.title}
                          </p>
                        </td>
                        <td className="p-4 border-b border-slate-200 py-5">
                          <img
                            src={eachData.thumbnail}
                            alt="Product 1"
                            className="w-16 h-16 object-cover rounded"
                          />
                        </td>
                        <td className="p-4 border-b border-slate-200 py-5">
                          <p className="text-sm text-slate-500">
                            <button disabled={eachData.quantity==1} onClick={() => dispatch(reduceQuantity(eachData))} className="border p-2 rounded">-</button>
                            {eachData.quantity}
                            <button
                              onClick={() => dispatch(addToCart(eachData))}
                              className="border p-2 rounded"
                            >
                              +
                            </button>
                          </p>
                        </td>
                        <td className="p-4 border-b border-slate-200 py-5">
                          <p className="text-sm text-slate-500">
                            ${eachData.totalPrice}
                          </p>
                        </td>

                        <td className="p-4 border-b border-slate-200 py-5">
                          <button

                          onClick={() => dispatch(removeItem(eachData))}
                            type="button"
                            className="text-slate-500 hover:text-slate-700"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              className="w-6 h-6"
                            >
                              <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                            delete
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  ))}
                </table>
              ) : (
                <h1>no record found</h1>
              )}
              <div className="flex gap-2">
                <button onClick={() => dispatch(emptyCart())} className="bg-red-400 text-white px-3 py-2 rounded-md">
                  Empty Cart
                </button>
                <button className="bg-blue-400 text-white px-3 py-2 rounded-md">
                  Shop More
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center align-center">
          <h1>Total Amount: {total}</h1>
          <button className="bg-green-400 text-white px-3 py-2 rounded-md w-1/2">
            CheckOut
          </button>
        </div>
      </div>
    </>
  );
};

export default AddCart;
