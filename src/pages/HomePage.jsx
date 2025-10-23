import React, { useEffect, useState } from "react";
import Searchbar from "../components/Searchbar";
import ImageGallery from "../components/ImageGallary";
import Modal from "../components/Modal";
import Button from "../components/Button";
import "../App.css";
import axios from "axios";
import Loadr from "../components/Loader";
import Pagination from "../components/Pagination";
import { MdCategory } from "react-icons/md";

const HomePage = () => {
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("tiger+fox");
  const [loading, setLoading] = useState(false);
  const [img, setImg] = useState("");
  const [modal, setModal] = useState(false);
  const [page, setPage] = useState(1);
  const API = 'https:pixabay.com/api/?key=52604029-67f002771d935d638ecbe0fbb&q=$%7Bsearch%7D&image_type=photo&page=$%7Bpage%7D'

  
  const handleChangePage = (type) => {
    if (type == "right") {
      setPage(page + 1);
    } else if (type == "left") {
      setPage(page - 1);
    }
  };

  const onSubmit = (value) => {
    setSearch(value);
  };

  const fetchData = async () => {
    setLoading(true);
    const data = await axios.get(API);
    console.log(data);

    setImages(data.data.hits);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [search, page]);

  const handleClick = (img) => {
    setImg(img);
    setModal(true);
  };

  const closeModal = () => setModal(false);

  const styles = {
    backgroundImage: images.length > 0
    ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${images[0].largeImageURL})`
    : "none",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  minHeight: "40vh",
  transition: "background-image 0.5s ease-in-out",
  color: "#fff", // чтобы текст стал видимым на тёмном фоне
}




  return (
    <div className="App">
      <Searchbar styles={styles} onSubmit={onSubmit} />
      {loading ? (
        <Loadr />
      ) : images.length > 0 ? (
        <>
          <ImageGallery handleClick={handleClick} images={images} />
          <Pagination handleChangePage={handleChangePage} currentPage={page} />
        </>
      ) : (
        <p className="no-data">
          Извините, по запросу {search}, ничего не найдено
        </p>
      )}

      {modal ? <Modal originalURL={img} closeModal={closeModal} /> : ""}
    </div>
  );
};

export default HomePage;
