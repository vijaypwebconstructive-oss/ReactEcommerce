import { useState, useRef, useEffect } from "react";
import * as fabric from "fabric";
import Setting from "./Setting";
import C2 from './assets/C2.png'
import Dropdown from "./Dropdown";


function CanvasApp() {
  const [canvas, setCanvas] = useState(null);
  const canvasRef = useRef(null);
  let [isdropdown, setdropDown] = useState(false);
  const [numberSport,setNumberSport] = useState('');
  const [position,setPosition] = useState('')
  const[sport,setSports] = useState('')
  const [lists,setLists] = useState({
    gender:["Male","Female"],
    size:['Large','Small'],
    number:['One Sport','Two Sports'],
    position:['Left Position Sport','Right Position Sport'],
    sports :["Cricket","FootBall","Kabbadi","Archery"]
  })
  const [selectedGender, setSelectedGender] = useState('');

   const placeholderRef = useRef(null);

  useEffect(() => {
    let FabricCanvas;
    if (canvasRef.current) {
      FabricCanvas = new fabric.Canvas(canvasRef.current, {
        width: 500,
        height: 500,
        backgroundColor: "#fff",
      });
      FabricCanvas.renderAll();
      setCanvas(FabricCanvas);
    }

    return () => {
      if (FabricCanvas) {
        FabricCanvas.dispose();
      }
    };
  }, []);

  const addRect = () => {
    if (canvas) {
      const rect = new fabric.Rect({
        top: 50,
        left: 100,
        width: 60,
        height: 50,
        fill: "#c7c7c7",
      });
      canvas.add(rect);
    }
  };

  const addText = () => {
    if (canvas) {
      const text = new fabric.IText("Sample Text", {
        left: 150,
        top: 150,
        fontSize: 24,
        fontWeight: 400,
        fill: "#000",
      });
      canvas.add(text);
    }
  };

  const addTextbox = () => {
    if (canvas) {
      const paragraph = new fabric.Textbox(
        "This is a paragraph.\nIt can span multiple lines.\nYou can resize the box too.",
        {
          left: 50,
          top: 50,
          width: 250,
          fontSize: 18,
          fontFamily: "Arial",
          fill: "#333",
          textAlign: "left",
        }
      );
      canvas.add(paragraph);
    }
  };

  const handleImageUpload = (e) =>{
    const imgObj = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(imgObj);
    reader.onload = (e) =>{
      const imgUrl = e.target.result;
      const ImgElement = document.createElement('img');
      ImgElement.src =imgUrl;
      ImgElement.onload = function(){
        let img = new fabric.Image(ImgElement,{
          left: 100,
          top: 20,
          scaleX: 200 / ImgElement.width,
          scaleY: 200 / ImgElement.height,
          selectable: true
        })
        canvas.add(img)
      }
    }
  }

  const handleDelete = () => {
  if (!canvas) return;

  const activeObject = canvas.getActiveObject();
  if (activeObject) {
    canvas.remove(activeObject);
    canvas.discardActiveObject(); // clears selection
    canvas.renderAll();
  }
};

const addImagePlaceholder = () => {
 
  const dummyImg = document.createElement("img");
  const img = new fabric.Image(dummyImg, {
        left: 150,
        top: 100,
        width: 200,
        height: 200,
        selectable: false,
      });

      canvas.add(img);
      placeholderRef.current = img;
}

 const handleImageClick = (url) => {
    if (placeholderRef.current) {
      placeholderRef.current.setSrc(url, () => {
        canvas.renderAll();
      }, { crossOrigin: "anonymous" });
    }
  };

const showdropdown = () =>{
  setdropDown(isdropdown => !isdropdown)
  console.log(isdropdown)
}


  return (
    <>

    <style>{`
    .button-container{
    width: 500px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    justify-content: center;
    align-items: center;
    }

    `}
      
    </style>

    <div className="button-container">
      <button onClick={addRect}>Add Rectangle</button>
      <button onClick={addText}>Add Text</button>
      <button onClick={addTextbox}>Add Multiline Text</button>
      <button onClick={addImagePlaceholder}>Add Image PlaceHolder</button>
      <button onClick={handleDelete}>Delete</button>
      <button onClick={showdropdown}>{isdropdown ? 'Remove Dropdown' : ' Add Dropdown'}</button>

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      {/* <select onChange={handleSelectChange} ref={selectRef}>
        <option defaultselected="true">Select Gender</option>
        {
        lists.gender.map((item,index)=>(
          <option key={index} value={item}>{item}</option>
        )
        )
        }</select>
{/* if male is selected */}

      {/* {selectedGender ==='Male' &&(<>
      <label>Select number of Sport Men</label>
      <select onChange={(e)=> setNumberSport(e.target.value)}>
       <option defaultselected="true">Select Number of Sport</option>
       {
        lists.number.map((item,index)=>(
          <option  key={index} value={item}>{item}</option>
        ))
       }
      </select>
      </>)}

      {selectedGender==='Female' &&(<>
      <label>Select number of Sport Women's</label>
      <select onChange={(e)=> setNumberSport(e.target.value)}>
       <option defaultselected="true">Select Number of Sport</option>
       {
        lists.number.map((item,index)=>(
          <option  key={index} value={item}>{item}</option>
        ))
       }
      </select>
      </>)}

      {numberSport=='One Sport' && (<>
      <label>Select Sports:</label>
      <select>
        <option defaultselected="true">Select Sports</option>
        {
          lists.sports.map((item,index)=>(
            <option key={index} value={item}>{item}</option>
          ))
        }
      </select>
      </>) 

      
      }
      {numberSport=='Two Sports' &&(<>
          <label>Left Side position Sport:</label>
      <select>
        <option defaultselected="true">Select Position</option>
        {
          lists.sports.map((item,index)=>(
            <option key={index} value={item}>{item}</option>
          ))
        }
      </select>

       <label>Right Side position Sport:</label>
      <select>
        <option defaultselected="true">Select Position</option>
        {
          lists.sports.map((item,index)=>(
            <option key={index} value={item}>{item}</option>
          ))
        }
      </select>
      </>) 

      } */} 


    </div>
      
      {/* <div style={{ marginTop: "10px" }}>
        <button onClick={addDropdown}>Add Select Element</button>
        <button onClick={addOption}>Add Option</button>
        <p>Selected: {selected}</p>
      </div> */}
      <canvas id="Canvas" ref={canvasRef} />
       <Setting canvas={canvas} />
       <Dropdown Dropdown={isdropdown}  />
      
    </>
  );
}

export default CanvasApp;
