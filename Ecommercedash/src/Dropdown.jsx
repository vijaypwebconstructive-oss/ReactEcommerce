import { useState, useRef, useEffect } from "react";
import C1 from './assets/C1.png'
import C2 from './assets/C2.png'
import C3 from './assets/C3.png'
import C4 from './assets/C4.png'
import C5 from './assets/C5.png'
import F1 from './assets/F1.png'
import F2 from './assets/F2.png'
import F3 from './assets/F3.png'
import F4 from './assets/F4.png'

function Dropdown({Dropdown}){
    const [imgLists,setImgLists] = useState({
        Cricket:[C1,C2,C3,C4,C5],
        FootBall:[F1,F2,F3,F4]
    })

    const [position,setPosition] = useState('')
    const [numberSport,setNumberSport] = useState('');
    const[Lsport,setLSport] = useState('')
    const[Rsport,setRSport] = useState('')
    const [lists,setLists] = useState({
    gender:["Male","Female"],
    size:['Large','Small'],
    number:['One Sport','Two Sports'],
    position:['Left Position Sport','Right Position Sport'],
    sports :["Cricket","FootBall","Kabbadi","Archery"] })

  const [selectedGender, setSelectedGender] = useState('');

    const handleSelectChange = (e) =>{
    setSelectedGender(e.target.value);
    } 



    return(
        <div className="Dropdown-container"  style={{display:"flex", justifyContent:"flex-start", alignItems:"center", flexDirection:"column"}}>
            
            {Dropdown && (
                <>
                    <select onChange={handleSelectChange} >
                    <option defaultselected="true">Select Gender</option>
                    {
                    lists.gender.map((item,index)=>(
                    <option key={index} value={item}>{item}</option>
                    )
                    )
                    }</select>

                    {selectedGender ==='Male' &&(<>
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
                        <select onChange={(e)=> setLSport(e.target.value)}>
                            <option defaultselected="true">Select Sports</option>
                            {
                            lists.sports.map((item,index)=>(
                                <option key={index} value={item}>{item}</option>
                            ))
                            }
                        </select>
                            
                          <div className="imglist">
                                {Lsport === 'Cricket' && (<>
                                    {
                                        imgLists.Cricket.map((item,index)=>(
                                            <img src={item} width="50" height="50" alt="" style={{color:"#fff",filter: "invert(1)"}} />
                                        ))
                                    }
                                </>)}

                                {Lsport === 'FootBall' && (<>
                                    {
                                        imgLists.FootBall.map((item,index)=>(
                                            <img src={item} width="50" height="50" alt="" style={{color:"#fff",filter: "invert(1)"}} />
                                        ))
                                    }
                                </>)}
                            </div>   

                        </>) 
                        }
                {numberSport=='Two Sports' &&(<>
                    <label>Left Side position Sport:</label>
                <select onChange={(e)=> setLSport(e.target.value)}>
                    <option defaultselected="true">Select Position</option>
                    {
                    lists.sports.map((item,index)=>(
                        <option key={index} value={item}>{item}</option>
                    ))
                    }
                </select>

                {/* Sports Icon Right display */}
                <div className="imglist">
                {Lsport === 'Cricket' && (<>
                    {
                        imgLists.Cricket.map((item,index)=>(
                            <img src={item} width="50" height="50" alt="" style={{color:"#fff",filter: "invert(1)"}} />
                        ))
                    }
                </>)}

                {Lsport === 'FootBall' && (<>
                    {
                        imgLists.FootBall.map((item,index)=>(
                            <img src={item} width="50" height="50" alt="" style={{color:"#fff",filter: "invert(1)"}} />
                        ))
                    }
                </>)}
                </div>


                <label>Right Side position Sport:</label>
                <select onChange={(e)=> setRSport(e.target.value)}>
                    <option defaultselected="true">Select Position</option>
                    {
                    lists.sports.map((item,index)=>(
                        <option key={index} value={item}>{item}</option>
                    ))
                    }
                </select>

                {/* Sports Icon Right display */}
                <div className="imglist">
                {Rsport === 'Cricket' && (<>
                    {
                        imgLists.Cricket.map((item,index)=>(
                            <img src={item} 
                                width="50" 
                                height="50" 
                                alt="" 
                                style={{color:"#fff",filter: "invert(1)"}} 
                                />
                        ))
                    }
                </>)}

                {Rsport === 'FootBall' && (<>
                    {
                        imgLists.FootBall.map((item,index)=>(
                            <img src={item} 
                                width="50" 
                                height="50" 
                                alt="" 
                                onClick={() => handleImageClick(img)}
                                style={{color:"#fff",filter: "invert(1)"}} 
                            />
                        ))
                    }
                </>)}
                </div>
                </>) 
                }

                </>
            )}
        </div>
    )

}

export default Dropdown;