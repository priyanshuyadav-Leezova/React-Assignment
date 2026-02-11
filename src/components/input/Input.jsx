
const Input = ({ label, name, type, value, onChange, error, isPassword, showPassword, togglePassword }) => {
  return (
    <div className='fieldGroup'>
      <label htmlFor={name}>
        {label} <span style={{ color: 'red' }}>*</span>
      </label>
      
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <input
          id={name}
          name={name}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          placeholder={label}
          onChange={onChange}
          value={value}
        />
        
{isPassword && (
  <button 
    type="button" 
    onClick={togglePassword}
    style={{
      position: 'absolute', 
      right: '5px', 
      top: '18px', 
      background: 'none', 
      color: '#033452', 
      width: 'auto', 
      border: 'none', 
      cursor: 'pointer',
      fontSize: '16px' 
    }}
  >
    
    <i className={showPassword ?  "fa-solid fa-eye": "fa-solid fa-eye-slash"}></i>
  </button>
)}
      </div>
      
      <span className="errorText">{value ? error : ""}</span>
    </div>
  );
};

export default Input;