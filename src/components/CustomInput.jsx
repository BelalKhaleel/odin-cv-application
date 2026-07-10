import '../styles/CustomInput.css'

export default function CustomInput({ label, id, name, value, type='text', onChange}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {' '}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
      />
      <br></br>
    </div>
  );
}
