import React, { useRef, useState } from 'react'
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";


const categories = [
  "backgrounds",
  "fashion",
  "nature",
  "science",
  "education",
  "feelings",
  "health",
  "people",
  "religion",
  "places",
  "animals",
  "industry",
  "computer",
  "food",
  "sports",
  "transportation",
  "travel",
  "buildings",
  "business",
  "music"
]

const SeleckCategory = ({ onSubmit}) => {
  const refList = useRef()
const [coordinate, setCoordinate] = useState(false)
  const handeleft = () => {
    refList.current.scrollBy({ left: -200, behavior: "smooth" });
  }

  const handleRight = () => {
    refList.current.scrollBy({ left: 200, behavior: "smooth" });
  }


const handleClick = (event) => {
  if (event.target !== event.currentTarget) {
onSubmit(event.target.textContent);

}
}

  return (
    <div className='select-category'>
      <button onClick={handeleft} className='btn'>
        <MdKeyboardArrowLeft size={30} color='#fff'/>
      </button>
      <ul onClick={handleClick} ref={refList} className='category-list'>
        {categories.map((el) => (
          <button key={el}>{el}</button>
        ))}
      </ul>
      <button onClick={handleRight} className='btn'>
        <MdKeyboardArrowRight size={30} />
      </button>
    </div>
  )
}

export default SeleckCategory

