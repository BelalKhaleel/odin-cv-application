import "../styles/Personal.css";
import { useState } from "react";
import CustomInput from "./CustomInput";
import EditSubmitButton from "./EditSubmitButton";

export default function Personal() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "Belal Khaleel",
    email: "belal.m.khaleel@gmail.com",
    phone: "+96176457539",
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setGeneralInfo({ ...generalInfo, [e.target.name]: e.target.value });
  };

  const handleClick = () => setIsEditing(!isEditing);

  return (
    <div className="wrapper">
      <h2>Personal Information</h2>
      <fieldset className="personal-details">
        {isEditing ? (
          <CustomInput
            label="Name:"
            id="name"
            name="name"
            value={generalInfo.name}
            onChange={handleChange}
          />
        ) : (
          <span>Name: {generalInfo.name}</span>
        )}
        {isEditing ? (
          <CustomInput
            label="Email:"
            id="email"
            name="email"
            value={generalInfo.email}
            type="email"
            onChange={handleChange}
          />
        ) : (
          <span>Email: {generalInfo.email}</span>
        )}
        {isEditing ? (
          <CustomInput
            label="Phone:"
            id="phone"
            name="phone"
            value={generalInfo.phone}
            type="tel"
            onChange={handleChange}
          />
        ) : (
          <span>Phone: {generalInfo.phone}</span>
        )}
        <EditSubmitButton isEditing={isEditing} onClick={handleClick} />
      </fieldset>
    </div>
  );
}
