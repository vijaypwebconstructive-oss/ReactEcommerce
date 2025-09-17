import { setEnv } from 'fabric';
import {useState,useEffect} from 'react';

function Setting({canvas}){

    const [selectedObject, setSeletectedObject] = useState(null);
    const [width,setWidth] = useState(0);
    const [height,setHeight] = useState(0);
    const [diameter,setDaimeter] = useState(0);
    const [text,setText] = useState('')
    const [fontsize,setfontsize] = useState('');
    const [fontWeight,setfontWeight] = useState('');
    const [color,setColor] = useState('');
    const [placeholder,setPlaceholder] = useState('');

    useEffect(()=>{
        if(canvas){
            canvas.on('selection:created',(e)=>{
                handleObjectSection(e.selected[0]);
                
            })

            canvas.on('selection:updated',(e)=>{
                handleObjectSection(e.selected[0]);
               
            })

            canvas.on('selection:cleared',(e)=>{
                setSeletectedObject(null);
                clearSettings()
            })

            canvas.on('selection:modified',(e)=>{
                handleObjectSection(e.target);
                
            })

            canvas.on('selection:scaling',(e)=>{
                handleObjectSection(e.target);
                
            })
        }

    },[canvas])

    const handleObjectSection = (obj)=>{
        if(!obj) return
        console.log(obj)
        setSeletectedObject(obj)
        if(obj.type === "rect"){
            setWidth(Math.round(obj.width * obj.scaleX))
            setHeight(Math.round(obj.height * obj.scaleY))
            setColor(obj.fill);
            setDaimeter("");
        }else if(obj.type === 'circle'){
            setWidth("");
            setHeight("");
            setColor(obj.fill);
            setDaimeter(obj.diameter);
        }else if (obj.type === "IText"){
            setText(obj.text);
            setfontsize(obj.fontsize);
            setfontWeight(obj.fontWeight);
            setColor(obj.fill)
        }else if (obj.type === "Textbox"){
            setText(obj.text);
            setfontsize(obj.fontsize);
            setfontWeight(obj.fontWeight);
            setColor(obj.fill)
        }else if(obj.type === "image"){
             setWidth(Math.round(obj.width * obj.scaleX))
            setHeight(Math.round(obj.height * obj.scaleY))
        }
    }

    const clearSettings = () =>{
        setColor("")
        setDaimeter("")
        setHeight('')
        setWidth("")
    }

    const handleheightChange = (e) =>{
        let value = e.target.value.replace(/,/g,"");
        let intValue = parseInt(value,10)
        setHeight(intValue);

        if(selectedObject && selectedObject.type === 'rect' && intValue >=0){
            selectedObject.set({height:intValue / selectedObject.scaleY})
            canvas.renderAll()
        }

        
        if(selectedObject && selectedObject.type === 'image' && intValue >=0){
            selectedObject.set({scaleY:intValue / selectedObject.scaleY})
            canvas.renderAll()
        }

    }

    const handleWidthChange = (e)=>{
        let value =e.target.value.replace(/,/g,"");
        let intValue = parseInt(value,10)
        setWidth(intValue)

        if( selectedObject && selectedObject.type === 'rect' && intValue >= 0){
             selectedObject.set({width:intValue / selectedObject.scaleX})
            canvas.renderAll()
        }
        if( selectedObject && selectedObject.type === 'image' && intValue >= 0){
             selectedObject.set({scaleX:intValue / selectedObject.scaleX})
            canvas.renderAll()
        }
    }

    
    const handleColorChange = (e) =>{
        let value = e.target.value;
        setColor(value);

        if(selectedObject){
            selectedObject.set({fill:value})
            canvas.renderAll()
        }
    }


    return(
            // rectangle settings
        <div className="toolbar" style={{ display:"flex" , flexDirection:"column", margin:"0px"}}>
            {selectedObject && selectedObject.type === "rect" && (
                <>
                <label>width:</label>
                <input
                    type="text"
                    value={width}
                    onChange = {handleWidthChange}
                    placeholder='Width'
                />
                <label>height:</label>
                <input
                    type="text"
                    value={height}
                     onChange = {handleheightChange}
                    placeholder='Height'
                />
                <input
                    type="text"
                    value={color}
                     onChange = {handleColorChange}
                    placeholder='Width'
                />
                </>
            )}
            {/* for a img */}


            {selectedObject && selectedObject.type === "image" && (
                <>
                <label>width:</label>
                <input
                    type="number"
                    value={width}
                    onChange = {handleWidthChange}
                    placeholder='Width'
                />
                <label>height:</label>
                <input
                    type="number"
                    value={height}
                     onChange = {handleheightChange}
                    placeholder='Height'
                />
                </>
            )}

            {/* Text seeting */}
     {selectedObject?.type?.includes('text') && (
     <>
    <label>Text:</label>
    <input
      type="text"
      value={text}
      onChange={(e) => {
        let value = e.target.value
        setText(value)
        selectedObject.set({ text: e.target.value });
        canvas.renderAll();
        // setSeletectedObject({ ...selectedObject }); // or force re-render
      }}
      placeholder={placeholder}
    />

    <label>FontSize:</label>
    <input
      type="number"
      value={fontsize}
      onChange={(e) => {
        setfontsize(parseInt(e.target.value.replace(/,/g,"")))
        selectedObject.set({ fontSize: parseInt(e.target.value, 10) });
        canvas.renderAll();
        
      }}
      placeholder="Font Size"
    />

    <label>fontWeight:</label>
    <input
      type="number"
      value={fontWeight}
      onChange={(e) => {
        setfontWeight(parseInt(e.target.value.replace(/,/g,"")))
        selectedObject.set({ fontWeight: parseInt(e.target.value, 10) });
        canvas.renderAll();
       
      }}
      placeholder="FontWeight"
    />

    <label>Text Color:</label>
    <input
        type="text"
        value={color}
        onChange = {handleColorChange}
        placeholder='Color'
    />

    <label>Placeholder:</label>
    <input
    type='text'
    placeholder='Add PlaceHolder for text'
    onChange ={(e)=>{
        setPlaceholder(e.target.value)
    }}
    />
  </>
)} 

{/* for TextBox */}
 {selectedObject?.type?.includes('TextBox') && (
  <>
    <label>Text:</label>
    <input
      type="text"
      value={text}
      onChange={(e) => {
        let value = e.target.value
        setText(value)
        selectedObject.set({ text: e.target.value });
        canvas.renderAll();
        // setSeletectedObject({ ...selectedObject }); // or force re-render
      }}
      placeholder="Text"
    />
    <label>FontSize:</label>
    <input
      type="number"
      value={fontsize}
      onChange={(e) => {
        setfontsize(parseInt(e.target.value.replace(/,/g,"")))
        selectedObject.set({ fontSize: parseInt(e.target.value, 10) });
        canvas.renderAll();
        
      }}
      placeholder="Font Size"
    />

    <label>fontWeight:</label>
    <input
      type="number"
      value={fontWeight}
      onChange={(e) => {
        setfontWeight(parseInt(e.target.value.replace(/,/g,"")))
        selectedObject.set({ fontWeight: parseInt(e.target.value, 10) });
        canvas.renderAll();
       
      }}
      placeholder="FontWeight"
    />
    <label>Text Color:</label>
    <input
        type="text"
        value={color}
        onChange = {handleColorChange}
        placeholder='Color'
    />
  </>
)}
            
        </div>
    )
}

export default Setting;