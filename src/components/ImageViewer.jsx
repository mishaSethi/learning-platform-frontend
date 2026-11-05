import { useEffect, useRef, useState } from "react";
import{
  FiChevronLeft,
  FiChevronRight,
  FiMinus,
  FiPlus,
  FiX,
} from "react-icons/fi";
import "./ImageViewer.css";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;

const limitZoom = (zoom) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));

export default function ImageViewer({
  photos, startIndex, onClose
}){
  const [index, setIndex] = useState(startIndex);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const stageRef = useRef(null);
  const photo = photos[index];

  function showPhoto(step){
    setIndex((current) => (current+step+photos.length) % photos.length);
    setZoom(MIN_ZOOM);
  }
  useEffect(() => {
    function handleKey(event){
      if (event.key === "Escape") onClose();
      if(event.key === "ArrowRight" || event.key === "ArrowLeft"){
      const step = event.key === "ArrowRight" ? 1 : -1;
      setIndex((current) => (current + step + photos.length) % photos.length);
      setZoom(MIN_ZOOM); 
      }
      if(event.key === "+" || event.key === "="){
        setZoom((current) => limitZoom(current + ZOOM_STEP));
      }
      if(event.key ==="-"){
        setZoom((current) => limitZoom(current - ZOOM_STEP));
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  },[photos.length, onClose]);

  useEffect(() => {
    const stage = stageRef.current;
    function handleWheel(event) {
      event.preventDefault();
      const change = event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      setZoom((current) => limitZoom(current + change));
    }
    stage.addEventListener("wheel", handleWheel, {passive : false});
    return () => stage.removeEventListener("wheel", handleWheel);
  }, []);
  
  useEffect(() =>{
   const stage = stageRef.current;
   stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
   stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
  }, [zoom, index]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <div className="viewer-bar">
        <span className="viewer-count">{index + 1} / {photos.length}
        </span>
        <div className="viewer-tools">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom === MIN_ZOOM}
            onClick={() => setZoom(limitZoom(zoom - ZOOM_STEP))}
          >
            <FiMinus />
          </button>
          <span className="viewer-zoom">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom === MAX_ZOOM}
            onClick={() => setZoom(limitZoom(zoom + ZOOM_STEP))}
          >
            <FiPlus />
          </button>
          <button type="button" aria-label="Close" onClick={onClose}>
            <FiX />
          </button>
      </div>
    </div>

     {/* When zoomed in, this area scrolls so the user can move around the photo */}
      <div className="viewer-stage" ref={stageRef}>
        <img
          src={photo.src}
          alt={photo.alt}
          style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
        />
      </div>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="viewer-arrow left"
            aria-label="Previous photo"
            onClick={() => showPhoto(-1)}
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            className="viewer-arrow right"
            aria-label="Next photo"
            onClick={() => showPhoto(1)}
          >
            <FiChevronRight />
          </button>
        </>
      )}
      <p className="viewer-caption">
        {photo.alt}.{" "}
        <small>
          Photo:{" "}
          <a href={photo.credit.page} target="_blank" rel="noreferrer">
            {photo.credit.artist}
          </a>
          , {photo.credit.license}
        </small>
      </p>
    </div>
  );
}
