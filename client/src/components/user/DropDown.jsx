import React from 'react'
import { useNavigate } from 'react-router-dom';

const DropDown = ({ sortval, setSortval, input, searchParams, setSearchParams }) => {
  const navigate = useNavigate();

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSortval(newSort);

    const params = new URLSearchParams(searchParams ? searchParams.toString() : '');

    if (newSort) {
      params.set('sort', newSort);
    } else {
      params.delete('sort');
    }

    if (setSearchParams) {
      setSearchParams(params);
      return;
    }

    const queryString = params.toString();
    navigate(queryString ? `/notes?${queryString}` : '/notes');
  };

  return (
    <>
      <select
        value={sortval}
        onChange={handleSortChange}
        name='dropdown'
        id='dropdown'
        className='w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer tracking-wide shadow-sm transition-all focus:border-gray-400'
      >
        <option value=''>Latest</option>
        <option value='priceLow'>Low to High</option>
        <option value='priceHigh'>High to Low</option>
      </select>
    </>
  )
}

export default DropDown;