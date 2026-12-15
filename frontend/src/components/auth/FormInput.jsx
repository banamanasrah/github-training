//FormInput.jsx defines the reusable structure of an input field.

function FormInput({label,type,value,onChange}){
return (
<div className="form-input">
<label>{label}</label>
<input 
    type={type}
    value= {value}
    onChange={(e)=>onChange(e.target.value)}
    
 />

</div>
);

}
export default FormInput;