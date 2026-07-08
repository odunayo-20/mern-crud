import { Search, X } from 'lucide-react'
import React from 'react'

const SearchBar = ({ value, onChange, onClear, ItemsPerPage, onItemsPerPageChange, currentPage, totalUsers }) => {

  const startUser = totalUsers === 0 ? 0 : (currentPage - 1) * ItemsPerPage + 1;
  const endUser = Math.min(currentPage * ItemsPerPage, totalUsers)
  return (
    <div className='bg-gray-900 rounded-lg shadow-lg p-4 border border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        {/* Search Input */}
        <div className='relative flex-1'>
            <Search size={18} className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none' />
            <input type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder='Search by name, email phone or status....' className='w-full pl-10 pr-18 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-green-500 outline-none' />

            {/* Conditional Rendering */}
            {
              value && (
<button className='absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white hover:bg-gray-700 p-1 rounded-full transition-all'>
            <X size={16} />
            </button>
              )
            }
            
        </div>

        {/* Rows per page & info */}
        <div className='flex items-center gap-4'>
          <span className='text-sm text-gray-400'>
            Showing {startUser} to {endUser} of {totalUsers} users
          </span>
          <div className='flex items-center gap-2'>

            <label className='text-sm text-gray-400'>Rows</label>
            <select className='px-3 py-1.5 bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-sm'>
                <option>5</option>
                <option>10</option>
                <option>15</option>
                <option>25</option>
                <option>50</option>
            </select>
          </div>
        </div>
    </div>
  )
}

export default SearchBar