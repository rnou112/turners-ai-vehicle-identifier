import { useState } from 'react'
import data from '../../data/data.json'
import './CalculatePremium.css'
import Dropdown from '../../components/Dropdown';

function CalculatePremium() {
  const [type, setType] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [uploadedImage, setUploadedImage] = useState("");
  const [selectedMakeModels, setSelectedMakeModels] = useState([]);

  const[index,setIndex]=useState({});

  const handleTypeChange = (event) => {
    setType(event.target.value);
  };

  const handleMakeChange = (event) => {
    const selectedMake = event.target.value;
    const makeObject= (data.makes).find(obj => obj && obj["name"] === selectedMake);

    setMake(selectedMake);
    setModel("");
    setYear("");
    setSelectedMakeModels(makeObject.models)
  }

  const handleModelChange = (event) => {
    const selectedModel = event.target.value;
    setModel(selectedModel);
    setYear("");
  };

  const handleMyCarImageChange =(e) =>{
    const file=e.target.files[0];
    const fileURL=URL.createObjectURL(file);
    const filePath=URL.parse(file);
    setUploadedImage(filePath);
  }
  
  const allMakes=data.makes.map(item =>  Object.values(item)[0]);

  return (
    <>
      <div id="container">
        <h2>Find your Premium</h2>
        <span>
          A premium is the amount of money you pay for insurance protection. This amount can vary depending on several factors.
          Select you vehicle details manually or upload a picture of your vehicle to autofill.
        </span>
        <div id="tab">
          <h3>Enter details and calculate premium</h3>
        </div>
        <div id="outer">
          <div id="inner">
            <div id="types">
              {data.types.map((item, index) => (
                <div id="item" key={index}>
                  <img src={`/src/assets/types/${item}.png`} />             
                  <label>
                    <input
                      type="radio"
                      name="typesGroup" 
                      value={item}
                      checked={type === item}
                      onChange={handleTypeChange}
                    />
                    {item}
                  </label>
                </div>
              ))}
            </div>
            <div id="vertical-line"/> 
            <div id="right-section"> 
              <div id="image-uploader">
                <span id="place">Upload you car image by clicking this button</span>
                <input type="file" id="file" onChange={handleMyCarImageChange} hidden/>
                <label for="file" className='label-button'>My Car</label>
              </div>
              <div id="make">
                <span>Make</span>
                <Dropdown options={allMakes} optionsTitle="All Makes" handleChange={handleMakeChange}/>
              </div>
              <div id="model">
                <span>Model</span>
                <Dropdown options={selectedMakeModels} optionsTitle="All Models" handleChange={handleModelChange}/>
              </div>
              <div id="year">
                <span>Year</span>
                <input type="text" value={year}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CalculatePremium
