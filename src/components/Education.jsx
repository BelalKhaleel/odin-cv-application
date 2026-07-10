import "../styles/Education.css";
import { useState } from "react";
import CustomInput from "./CustomInput";
import EditSubmitButton from "./EditSubmitButton";
import AddButton from "./AddButton";
import DeleteButton from "./DeleteButton";

let nextId = 2;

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
  const handleAddBtnClick = () => {
    setEducation([
      ...education,
      {
        id: nextId++,
        school: "",
        title_of_study: "",
        start_date: "",
        end_date: "",
      },
    ]);
  };
  const handleDelete = (id) => {
    setEducation(education.filter(edu => edu.id !== id));
  }

  return (
    <section className="education">
      <h2>Education</h2>
      {education.map((edu) => (
        <div className="field" key={edu.id}>
          {isEditing ? (
            <>
              <DeleteButton onClick={() => handleDelete(edu.id)} />
              <CustomInput
                label="School:"
                id="school"
                name="school"
                value={edu.school}
                onChange={(e) =>
                  handleChange(edu.id, e.target.name, e.target.value)
                }
              />
              <CustomInput
                label="Title of Study:"
                id="title_of_study"
                name="title_of_study"
                value={edu.title_of_study}
                onChange={(e) =>
                  handleChange(edu.id, e.target.name, e.target.value)
                }
              />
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
            </>
          ) : (
            <dl>
              <div className="field-item">
                <dt>School: </dt>
                <dd>{edu.school}</dd>
              </div>
              <div className="field-item">
                <dt>Title of Study: </dt>
                <dd>{edu.title_of_study}</dd>
              </div>
              <div className="field-item">
                <dt>Start date: </dt>
                <dd>{edu.start_date}</dd>
              </div>
              <div className="field-item">
                <dt>End date: </dt>
                <dd>{edu.end_date}</dd>
              </div>
            </dl>
          )}
        </div>
      ))}
      <div className="button-container">
        <EditSubmitButton isEditing={isEditing} onClick={handleClick} />
        <AddButton isEditing={isEditing} onClick={handleAddBtnClick} />
      </div>
    </section>
  );
}
