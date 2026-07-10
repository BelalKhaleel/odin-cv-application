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
    <div>
      <h2>Personal Information</h2>
      <div className="personal-details">
        {isEditing ? (
          <>
            <CustomInput
              label="Name:"
              id="name"
              name="name"
              value={generalInfo.name}
              onChange={handleChange}
            />
            <CustomInput
              label="Email:"
              id="email"
              name="email"
              value={generalInfo.email}
              type="email"
              onChange={handleChange}
            />
            <CustomInput
              label="Phone:"
              id="phone"
              name="phone"
              value={generalInfo.phone}
              type="tel"
              onChange={handleChange}
            />
          </>
        ) : (
          <dl>
            <div>
              <dt>Name: </dt>
              <dd>{generalInfo.name}</dd>
            </div>
            <div>
              <dt>Email: </dt>
              <dd>{generalInfo.email}</dd>
            </div>
            <div>
              <dt>Phone: </dt>
              <dd>{generalInfo.phone}</dd>
            </div>
          </dl>
        )}
      </div>
      <EditSubmitButton isEditing={isEditing} onClick={handleClick} />
    </div>
  );
}
