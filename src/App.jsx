import { useEffect, useState } from "react"
import "./App.css"
import Navbar from "./components/Navbar"
import EmployeeForm from "./components/EmployeeForm"
import EmployeeCard from "./components/EmployeeCard"

function App() {
  const [search, setSearch] = useState("")

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees")
    return savedEmployees ? JSON.parse(savedEmployees) : []
  })

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    department: "",
    email: ""
  })

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    )
  }, [employees])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addEmployee = (e) => {
    e.preventDefault()

    const newEmployee = {
      id: Date.now(),
      ...formData
    }

    setEmployees((prev) => [...prev, newEmployee])

    setFormData({
      name: "",
      position: "",
      department: "",
      email: ""
    })
  }

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.position} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <EmployeeForm
        formData={formData}
        handleChange={handleChange}
        addEmployee={addEmployee}
      />

      <section className="container">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
            />
          ))
        ) : (
          <h2 className="empty">
            No Employees Found
          </h2>
        )}
      </section>
    </>
  )
}

export default App