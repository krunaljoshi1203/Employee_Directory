function EmployeeCard({ employee }) {
  const emp = employee.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()

  return (
    <div className="card">
      <div className="avatar">
        {emp}
      </div>

      <h2>{employee.name}</h2>

      <p>{employee.position}</p>

      <span>{employee.department}</span>

      <p className="employee-email">
        {employee.email}
      </p>
    </div>
  )
}

export default EmployeeCard