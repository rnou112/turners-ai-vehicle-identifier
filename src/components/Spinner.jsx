import React from "react";
import { ClipLoader } from "react-spinners"; 
import './Spinner.css'

export default function Spinner({ loading }) {
  if (!loading) return null; 

  return (
    <div className="overlay">
      <ClipLoader size={60} className="loader"  aria-label="Getting vehicle data" />
    </div>
  );
}