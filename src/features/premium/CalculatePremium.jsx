import { useState } from 'react'
import './CalculatePremium.css'


function CalculatePremium() {
  const [image, setImage] = useState(null);
  const [showImage, setShowImage] = useState(false);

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
              <h1>types</h1>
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
