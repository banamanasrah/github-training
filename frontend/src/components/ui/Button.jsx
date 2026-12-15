

function Button({children,type="button",onClick,disable=false,className=""}){

  
    return (
        <button 
        type={type}
        onClick={onClick}
        disabled={disable}
        className={`auth-button ${className}`.trim()}
        >
              {children}
        </button>
  
);

}export default Button;




