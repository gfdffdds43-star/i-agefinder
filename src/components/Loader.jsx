import React from "react";
import { Audio } from "react-loader-spinner";

const Loader = () => {
  return (
    <div className="loader">
      <Audio
        height="80"
        width="200"
        radius="9"
        color="green"
        ariaLabel="loading"
      />
    </div>
  );
};

export default Loader;
