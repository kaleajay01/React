
function StudentInformation({ student, onChange }) {
  const fields = [
    {
      id: 'name',
      label: 'Student name',
      placeholder: 'Enter student name',
    },
    {
      id: 'studentId',
      label: 'Student ID',
      placeholder: 'Enter student ID',
    },
    {
      id: 'course',
      label: 'Course',
      placeholder: 'Enter course name',
    },
    {
      id: 'cohort',
      label: 'Learning cohort',
      placeholder: 'Enter learning cohort',
    },
  ];

  return (
    <section className="card" aria-labelledby="student-information-heading">
      <div className="card-heading">
        <div className="section-heading-group">
          <span className="section-icon" aria-hidden="true">♙</span>
          <h2 id="student-information-heading">
            Student Information
          </h2>
        </div>
      </div>

      <div className="student-fields">
        {fields.map((field) => (
          <div className="field" key={field.id}>
            <label htmlFor={`student-${field.id}`}>
              {field.label}
            </label>

            <input
              className="text-input"
              id={`student-${field.id}`}
              name={field.id}
              type="text"
              placeholder={field.placeholder}
              value={student[field.id] ?? ''}
              onChange={(event) =>
                onChange(field.id, event.target.value)
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudentInformation;
