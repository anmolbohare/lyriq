import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'

const Collection = () => {

  const { products, search, showSearch } = useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [onlyBestseller, setOnlyBestseller] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [sortType, setSortType] = useState('relevant');

  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    )
  }

  const applyFilter = () => {
    let copy = products.slice()

    // search filter
    if (showSearch && search) {
      copy = copy.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // size filter
    if (selectedSizes.length > 0) {
      copy = copy.filter(item =>
        item.sizes.some(s => selectedSizes.includes(s))
      )
    }

    // bestseller filter
    if (onlyBestseller) {
      copy = copy.filter(item => item.bestseller === true)
    }

    setFilterProducts(copy)
  }

  const sortProduct = () => {
    let copy = filterProducts.slice()
    switch (sortType) {
      case 'low-high':
        setFilterProducts(copy.sort((a, b) => a.price - b.price))
        break
      case 'high-low':
        setFilterProducts(copy.sort((a, b) => b.price - a.price))
        break
      default:
        applyFilter()
        break
    }
  }

  useEffect(() => {
    applyFilter()
  }, [selectedSizes, onlyBestseller, search, showSearch, products])

  useEffect(() => {
    sortProduct()
  }, [sortType])

  const sizes = ['S', 'M', 'L', 'XL', 'XXL']

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>

      {/* Filter Sidebar */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
            src={assets.dropdown_icon} alt="" />
        </p>

        {/* Size Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>SIZE</p>
          <div className='flex flex-wrap gap-2'>
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-3 py-1 text-sm border ${selectedSizes.includes(size)
                  ? 'bg-black text-white border-black'
                  : 'border-gray-300 text-gray-700'}`}>
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Bestseller Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <p className='flex gap-2 text-sm text-gray-700'>
            <input
              type='checkbox'
              checked={onlyBestseller}
              onChange={() => setOnlyBestseller(prev => !prev)}
              className='w-3'
            />
            Bestsellers Only
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          <select
            onChange={(e) => setSortType(e.target.value)}
            className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              audio={item.audio}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection