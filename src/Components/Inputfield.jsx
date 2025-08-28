import React from 'react'; 

const InputField = ({ type, placeholder, name, value, onChange}) => {
    return (
        <div className='inputContainer'>
            <input  
            className="border-1 w-full h-[40px] px-3 bg-white rounded-sm"
            type={type}
            placeholder={placeholder} 
            name={name} 
            value={value} 
            onChange={onChange} />
        </div>
    )
}
export default InputField