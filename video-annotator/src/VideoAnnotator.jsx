import { useState, useRef, useEffect } from 'react';

export default function VideoAnnotator() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [annotations, setAnnotations] = useState([]);
  const [videoSrc, setVideoSrc] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
    }
  };

  const handleCanvasClick = (e) => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const timestamp = videoRef.current.currentTime;
    
    setAnnotations(prev => [...prev, { x, y, timestamp }]);
  };

  const exportAnnotations = () => {
    const dataStr = JSON.stringify(annotations);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'annotations.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Update canvas dimensions when video loads
  useEffect(() => {
    const updateCanvasSize = () => {
      if (videoRef.current && canvasRef.current) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
      }
    };

    const video = videoRef.current;
    video?.addEventListener('loadedmetadata', updateCanvasSize);
    
    return () => {
      video?.removeEventListener('loadedmetadata', updateCanvasSize);
    };
  }, [videoSrc]);

  return (
    <div className="annotator-container">
      <input type="file" accept="video/*" onChange={handleFileUpload} />
      
      {videoSrc && (
        <div className="video-wrapper">
          <video
            ref={videoRef}
            src={videoSrc}
            controls
            crossOrigin="anonymous"
          />
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              pointerEvents: 'auto',
              cursor: 'crosshair'
            }}
          />
        </div>
      )}
      
      <button onClick={exportAnnotations} disabled={annotations.length === 0}>
        Export Annotations
      </button>
      
      <div className="annotations-list">
        {annotations.map((ann, i) => (
          <div key={i}>
            Point: ({ann.x.toFixed(1)}, {ann.y.toFixed(1)}) at {ann.timestamp.toFixed(2)}s
          </div>
        ))}
      </div>
    </div>
  );
}
