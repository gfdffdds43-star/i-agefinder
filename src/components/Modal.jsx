import React, { useState } from "react";
import Loadar from "./Loader";


const Modal = ({ originalURL, closeModal }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className="Overlay">
      <div className="Modal">
        {isLoaded && (
          <button className="modal-close" onClick={closeModal}>
            X
          </button>
        )}
        {!isLoaded && <Loadar />}
        <img
          src={originalURL}
          alt=""
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          style={{ display: isLoaded ? "block" : "none" }}
        />
      </div>
    </div>
  );
};

export default Modal;