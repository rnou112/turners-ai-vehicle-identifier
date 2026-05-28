import { useState } from 'react'

import data from '../../data/data.json'
import './CalculatePremium.css'

function CalculatePremium() {
  const [selectedType, setSelectedType] = useState("");

  const handleTypeChange = (event) => {
    setSelectedType(event.target.value);
  };

  return (
    <>
      <div id="container">
        <h2>Find your Premium</h2>
        <span>
            A premium is the amount of money you pay for insurance protection. This amount can vary depending on several factors.
            Upload the picture of your vehicle and calculate the premium here.
        </span>
        <div id="tab">
          <h3>Enter details and calculate premium</h3>
        </div>
        <div id="outer">
          <div id="inner">
            <div id="types">
              {data.types.map((type, index) => (
                <div id="item" key={index}>
                  <img src={`/src/assets/types/${type}.png`} />             
                  <label>
                    <input
                      type="radio"
                      name="typesGroup" 
                      value={type}
                      checked={selectedType === type}
                      onChange={handleTypeChange}
                    />
                    {type}
                  </label>
                </div>
              ))}
            </div>
            <div id="make-model-year">
              <span>make-model-year</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CalculatePremium
