import { useState,useEffect,useRef } from "react";

function Video({canvas, canvasRef}){
    const [videoSrc, setVideoSrc] = useState(null);
    const [fabricVideo, setFabricVideo] = useState(null);
    const [videoChunks,setVideoChunks] = useState([]);
    const [loadPercentage, setLoadPercentage] = useState(0);
    const [uploadMessage, setUploadMessage] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime,setRecordingTime] = useState(0)
    cost [isPlaying, setIsPlaying] = useState(false)

    const handleVideoUpload = (e) =>{
        const file = e.target.files[0];

        if(file){
           setLoadPercentage(0);
           setUploadMessage('');
           setVideoSrc(null);

           const URL = URL.createObjectURL(file);
           setVideoSrc(URL);
            const videoElement = document.createElement('video');
            videoElement.src=URL;
            videoElement.crossOrigin='anonymous';

            videoElement.addEventListener("loadeddata",()=>{
                const videoWidth = videoElement.videoWidth;
                const videoHeight = videoElement.videoHeight;

                videoElement.width= videoWidth;
                videoElement.height = videoHeight;

                const scale = Math.min(
                    canvas.width/videoHeight, canvas.height / videoHeight
                )
                canvas.RenderAll();
            })

            
        }
    }

    return(<>
    test
    </>)
}

export default Video;