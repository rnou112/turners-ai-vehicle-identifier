import { useState } from 'react'
import './Dropdown.css'

function Dropdown({options,optionsTitle, selectedOption,handleChange}) {

    const [selected, setSelected] = useState("");

    return (
        <>
        <select
            value={selectedOption}
            onChange={handleChange}
            >
            <option value="">
                {optionsTitle}
            </option>
            {options.map((option, index) => (
                <option key={index} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </>
  )
}

export default Dropdown
