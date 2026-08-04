import React from 'react'
import { useNavigate } from 'react-router-dom';

const DropDown = ({sortval,setSortval,input}) => {
    const navigate=useNavigate();
  return (
    <>
        <select 
            value={sortval}
        onChange={(e)=>{
            const newSort=e.target.value;
            setSortval(e.target.value);
            navigate(`/notes/?search=${encodeURIComponent(input)}&sort=${encodeURIComponent(newSort)}`)
        }
        } 
        name="dropdown" id="dropdown" className="w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer tracking-wide shadow-sm transition-all focus:border-gray-400">
            <option value="">filter</option>
            <option value="priceLow">Low to High</option>
            <option value="priceHigh">High to Low</option>
        </select>
    </>
  )
}

export default DropDown;