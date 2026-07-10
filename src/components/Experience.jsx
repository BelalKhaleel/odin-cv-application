import "../styles/Experience.css";
import { useState } from "react";
import CustomInput from "./CustomInput";
import EditSubmitButton from "./EditSubmitButton";
import AddButton from "./AddButton";
import DeleteButton from "./DeleteButton";

let nextId = 2;

export default function Experience() {
  const [isEditing, setIsEditing] = useState(false);
  const [experience, setExperience] = useState([
    {
      id: 1,
      company: "Creoshift",
      position: "Associate Backend Developer",
      main_responsibilities: 
`• Assisted in designing, developing, and deploying scalable, secure backend components and APIs using  Laravel.

• Collaborated with senior developers to gather requirements, contribute to new features, and support the implementation of robust digital solutions.

• Wrote clean, efficient, and well-documented code adhering to best practices and coding standards.

• Contributed to backend architecture and functionality with a focus on performance, reliability, and maintainability.

• Mentored interns and conducted code reviews to assess their performance.`,
      start_date: "June 2023",
      end_date: "July 2024",
    },
  ]);

  const handleChange = (id, field, value) => {
    setExperience(
      experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp,
      ),
    );
  };
  const handleClick = () => setIsEditing(!isEditing);
  const handleAddBtnClick = () => {
    setExperience([
      ...experience,
      {
        id: nextId++,
        company: "",
        position: "",
        main_responsibilities: "",
        start_date: "",
        end_date: "",
      },
    ]);
  };
  const handleDelete = (id) => {
    setExperience(experience.filter((exp) => exp.id !== id));
  };

  return (
    <section className="experience">
      <h2>Experience</h2>
        {experience.map((exp) => (
          <div className="field" key={exp.id}>
            {isEditing ? (
              <>
                <DeleteButton onClick={() => handleDelete(exp.id)} />
                <CustomInput
                  label="Company:"
                  id="company"
                  name="company"
                  value={exp.company}
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
                <CustomInput
                  label="Position:"
                  id="position"
                  name="position"
                  value={exp.position}
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
                <div>
                  <label htmlFor="main_responsibilities">
                    Main responsibilities:{" "}
                  </label>
                  <textarea
                    id="main_responsibilities"
                    name="main_responsibilities"
                    value={exp.main_responsibilities}
                    onChange={(e) =>
                      handleChange(exp.id, e.target.name, e.target.value)
                    }
                  ></textarea>
                </div>
                <CustomInput
                  label="Start date:"
                  id="start_date"
                  name="start_date"
                  value={exp.start_date}
                  type="tel"
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
                <CustomInput
                  label="End date:"
                  id="end_date"
                  name="end_date"
                  value={exp.end_date}
                  type="tel"
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
              </>
            ) : (
              <dl>
                <div>
                  <dt>Company: </dt>
                  <dd>{exp.company}</dd>
                </div>
                <div>
                  <dt>Position: </dt>
                  <dd>{exp.position}</dd>
                </div>
                <div>
                  <dt
                    style={{
                      minWidth: "fit-content",
                    }}
                  >
                    Main responsibilities:{" "}
                  </dt>
                  <dd
                    style={{
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {exp.main_responsibilities}
                  </dd>
                </div>
                <div>
                  <dt>Start date: </dt>
                  <dd>{exp.start_date}</dd>
                </div>
                <div>
                  <dt>End date: </dt>
                  <dd>{exp.end_date}</dd>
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
