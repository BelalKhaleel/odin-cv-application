import "../styles/Experience.css";
import { useState } from "react";
import CustomInput from "./CustomInput";
import EditSubmitButton from "./EditSubmitButton";

export default function Experience() {
  const [isEditing, setIsEditing] = useState(false);
  const [experience, setExperience] = useState([
    {
      id: 1,
      company: "Creoshift",
      position: "Associate Backend Developer",
      main_responsibilities: `Assisted in designing, developing, and deploying scalable, secure backend components and APIs using  Laravel,
        Collaborated with senior developers to gather requirements, contribute to new features, and support the implementation of robust digital solutions,
        Wrote clean, efficient, and well-documented code adhering to best practices and coding standards,
        Contributed to backend architecture and functionality with a focus on performance, reliability, and maintainability,
        Mentored interns and conducted code reviews to assess their performance`,
      start_date: "June 2023",
      end_date: "July 2024",
    },
  ]);

  const handleChange = (id, field, value) => {
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp 
    ));
  };
  const handleClick = () => setIsEditing(!isEditing);

  return (
    <div className="wrapper">
      <h2>Experience</h2>
      <dl className="experience">
        {experience.map((exp) => (
          <ul key={exp.id}>
            <li>
              {isEditing ? (
                <CustomInput
                  label="Company:"
                  id="company"
                  name="company"
                  value={exp.company}
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>Company: </dt>
                  <dd>{exp.company}</dd>
                </div>
              )}
              {isEditing ? (
                <CustomInput
                  label="Position:"
                  id="position"
                  name="position"
                  value={exp.position}
                  onChange={(e) =>
                    handleChange(exp.id, e.target.name, e.target.value)
                  }
                />
              ) : (
                <div>
                  <dt>Position: </dt>
                  <dd>{exp.position}</dd>
                </div>
              )}
              {isEditing ? (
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
              ) : (
                <div>
                  <dt style={{minWidth: 'fit-content'}}>Main responsibilities: </dt>
                  <dd>{exp.main_responsibilities}</dd>
                </div>
              )}
              {isEditing ? (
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
              ) : (
                <div>
                  <dt>Start date: </dt>
                  <dd>{exp.start_date}</dd>
                </div>
              )}
              {isEditing ? (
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
              ) : (
                <div>
                  <dt>End date: </dt>
                  <dd>{exp.end_date}</dd>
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
  