import React, {useState} from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import data from '../../data/data.json'
import getVehicleData from '../../services/api'
import './CalculatePremium.css'
import Dropdown from '../../components/Dropdown';
import Spinner from "../../components/Spinner";

function CalculatePremium() {
  const [loading,setLoading]=useState(false)
  const [vehicle,setVehicle]=useState({});
  const [selectedMakeModels, setSelectedMakeModels] = useState([]);

  const handleTypeChange = (event) => {
    setVehicle((vehicle)=>{
      return { ...vehicle,type:event.target.value}
    })
  };

  const handleMakeChange = (event) => {
    const selectedMake = event.target.value;
    setVehicle((vehicle)=>{
      return { ...vehicle, make:selectedMake, model:"", year:""}
    })
    selectedMake=="" ? setSelectedMakeModels([]) : fillModels(selectedMake);
  }

  const handleModelChange = (event) => {
    setVehicle((vehicle)=>{
      return { ...vehicle, model:event.target.value, year:""}
    })
  };

  const handleYearChange= (event)=>{
    setVehicle((vehicle)=>{
      return { ...vehicle, year:event.target.value}
    })
  }

  const handleMyCarImageChange =(e) =>{
    const file=e.target.files[0];
    const fileURL=URL.createObjectURL(file);

    if (!file && !file.type.startsWith('image/')) {
      toast.error("Upload an image file", { position: "top-right" });
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    (async () => {
        setLoading(true);
        const {type,make,model,year}=await getVehicleData(formData);
        setVehicle((vehicle)=>{
          return { ...vehicle, type:type,make:make, model:model, year:year}
        })
        make=="" ? setSelectedMakeModels([]) : fillModels(make);
        setLoading(false);
    })();
  }
  
  const fillModels= (selectedMake)=>{
    const makeObject= (data.makes).find(obj => obj && obj["name"] === selectedMake);
    setSelectedMakeModels(makeObject.models);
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
                      checked={vehicle.type === item}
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
                <input type="file" id="file"  accept="image/*" onChange={handleMyCarImageChange} hidden/>
                <label for="file" className='label-button'>My Car</label>
              </div>
              <div id="make">
                <span>Make</span>
                <Dropdown options={allMakes} optionsTitle="All Makes" selectedOption={vehicle.make} handleChange={handleMakeChange}/>
              </div>
              <div id="model">
                <span>Model</span>
                <Dropdown options={selectedMakeModels} optionsTitle="All Models" selectedOption={vehicle.model} handleChange={handleModelChange}/>
              </div>
              <div id="year">
                <span>Year</span>
                <input type="text" value={vehicle.year} onChange={handleYearChange}/>
              </div>
            </div>
          </div>
        </div>
        <ToastContainer />
        <Spinner loading={loading} />
      </div>
    </>
  )
}

export default CalculatePremium
