import { useEffect, useState } from 'react'
import axios from "axios"
import Searchbar from '../components/Searchbar'
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'
import Modal from '../components/Modal'

const VideoPage = () => {
    const [videos, setVideos] = useState([])
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [img, setImg] = useState("");
    const [modal, setModal] = useState(false);
    const [page, setPage] = useState(1);

    const API = `https://pixabay.com/api/videos?key=28598653-ac578a657988498e7082adc71&q=${search}&video_type=all&orientation=horizontal&per_page=8&page=${page}`

    const handleChangePage = (type) => {
      if (type == "right") {
        setPage(page + 1)
      } else if (type == "left" && page > 1) {
        setPage(page - 1)
      }
    }
    const onSubmit = (value) => {
      setSearch(value)
    }

    const fetchData = async () => {
      setLoading(true)
      const data = await axios.get(API)
      setVideos(data.data.hits)
      console.log(data);
      
      setLoading(false)
    }

    useEffect(() => {
     fetchData()     
    }, [search, page])

    const handleClick = (img) => {
      setImg(img)
      setModal(true)
    }

    const closeModal = () => setModal(false)


  return (
    <div className='App'>
        <Searchbar  videoSrc={videos.length > 0 ? videos[0].videos.medium.url : null} onSubmit={onSubmit}/> 
        {
          loading ? <Loader/> :
            videos.length> 0 ?
            <>
                <ul className='videos__list'>
                {   
                    videos.map((el) => <li className="videos__item" key={el.id}>
  <div className="video-wrapper">
    <video
      src={el.videos.medium.url}
      controls={false}
      preload="metadata"
      onPause={(e) => e.target.closest('.videos__item').classList.remove('playing')}
    ></video>
    <div
      className="play-btn"
      onClick={(e) => {
        const video = e.target.closest('.videos__item').querySelector("video");
        e.target.closest('.videos__item').classList.add('playing');
        video.setAttribute("controls", true);
        video.play();
      }}
    ></div>
  </div>
</li>
)
                }
                </ul> 
              <Pagination handleChangePage={handleChangePage} currentPage={page}/>
            </>
            :
          
            <p className='no-data'>Извините, по запросу {search}, ничего не найдено</p>}  
        {modal ? <Modal originalURL={img} closeModal={closeModal}/>: ""}
        
      </div>
  )
}

export default VideoPage