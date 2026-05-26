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
        <div id="image-uploader">
            <h3>Upload the picture of your vehicle</h3>
            <div id="input-group">
                <input type="file" id="file-input"/>
                <label id="file-label" for="file-input">Click here to select image</label>              
                <button type="submit">Upload picture</button>
            </div>          
        </div>
      </div>
    </>
  )
}

export default CalculatePremium
