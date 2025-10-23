import React from 'react'
import ImageGalleryItem from './ImageGalleryItem'


const ImageGallary = ({ images, handleClick }) => {
  return (
    <ul className='ImageGallery'>
      {images.map((el) => (
        <ImageGalleryItem key={el.id} {...el} handleClick={handleClick} />
      ))}
    </ul>
  )
}

export default ImageGallary
