import React from 'react'
import { FaArrowAltCircleUp } from "react-icons/fa";
import { FaArrowCircleDown } from "react-icons/fa";


const Pagination = ({currentPage, handleChangePage}) => {
  return (
    <div className='pagination'>
      <button onClick={() => handleChangePage("left")}>
      <FaArrowAltCircleUp size={40}/>
      </button>
      <span>{currentPage}</span>
      <button onClick={() => handleChangePage("right")}>
      <FaArrowCircleDown size={40} />
      </button>
    </div>
  )
}

export default Pagination
