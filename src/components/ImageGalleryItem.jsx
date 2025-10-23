import React from "react";

const ImageGalleryItem = ({ webformatURL, tags, handleClick, largeImageURL}) => {
  return (
    <li onClick={() => handleClick(largeImageURL)} className="ImageGalleryItem">

      <img 
      className="ImageGalleryItem-image"
        src={webformatURL}
        alt={tags} />
      </li>
  );
};

export default ImageGalleryItem;
