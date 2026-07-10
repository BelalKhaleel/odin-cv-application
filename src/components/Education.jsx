import "../styles/Education.css";
import { useState } from "react";
import CustomInput from "./CustomInput";
import EditSubmitButton from "./EditSubmitButton";

export default function Education() {
  const [isEditing, setIsEditing] = useState(false);
  const [education, setEducation] = useState([
    {
      id: 1,
      school: "Lebanese University",
      title_of_study: "Biology",
      start_date: "September 2015",
      end_date: "July 2018",
    },
  ]);

  const handleChange = (id, field, value) => {
    setEducation(
      education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu,
      ),
    );
  };
  const handleClick = () => setIsEditing(!isEditing);

  return (
    <div>
      <h2>Education</h2>
      <dl className="education">
        {education.map((edu) => (
          <ul key={edu.id}>
            <li>
              {isEditing ? (
                <CustomInput
                  label="School:"
                  id="school"
                  name="school"
                  value={edu.school}
                  onChange={(e) =>
                    handleChange(edu.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>School: </dt>
                  <dd>{edu.school}</dd>
                </div>
              )}
              {isEditing ? (
                <CustomInput
                  label="Title of Study:"
                  id="title_of_study"
                  name="title_of_study"
                  value={edu.title_of_study}
                  onChange={(e) =>
                    handleChange(edu.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>Title of Study: </dt>
                  <dd>{edu.title_of_study}</dd>
                </div>
              )}
              {isEditing ? (
                <CustomInput
                  label="Start date:"
                  id="start_date"
                  name="start_date"
                  value={edu.start_date}
                  type="tel"
                  onChange={(e) =>
                    handleChange(edu.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>Start date: </dt>
                  <dd>{edu.start_date}</dd>
                </div>
              )}
              {isEditing ? (
                <CustomInput
                  label="End date:"
                  id="end_date"
                  name="end_date"
                  value={edu.end_date}
                  type="tel"
                  onChange={(e) =>
                    handleChange(edu.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>End date: </dt>
                  <dd>{edu.end_date}</dd>
                </div>
              )}
            </li>
          </ul>
        ))}
        <EditSubmitButton isEditing={isEditing} onClick={handleClick} />
      </dl>
    </div>
  );
}
