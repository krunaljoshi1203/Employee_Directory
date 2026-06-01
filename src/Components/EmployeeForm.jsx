function EmployeeForm({
  formData,
  handleChange,
  addEmployee
}) {
  return (
    <form
      className="employee-form"
      onSubmit={addEmployee}
    >
      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="position"
        placeholder="Position"
        value={formData.position}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Add Employee
      </button>
    </form>
  )
}

export default EmployeeForm