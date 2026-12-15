import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout/layout";
import Home from "./screen/Home";
import Employee from "./screen/Employee";
import Department from "./screen/Department";

function App() {
	// array state to store employees and departments
	const [employees, setEmployees] = useState([]);
	const [departments, setDepartments] = useState([]);

	// form data for departments
	const [formDepartments, setFormDepartments] = useState({
		id: "",
		name: "",
	});

	// form data to structure employees
	const [formData, setFormData] = useState({
		id: "",

		// basic info
		name: "",
		age: 0,

		// education fields
		degree: "",
		degree_title: "",
		certs: [],

		// work fields
		department: "",
		role: "",
		salary: "",
		status: false,
	});
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route
						index
						element={<Home employees={employees} departments={departments} />}
					/>
					<Route
						path="/employees"
						element={
							<Employee
								formData={formData}
								setFormData={setFormData}
								setEmployees={setEmployees}
								employees={employees}
								departments={departments}
							/>
						}
					/>
					<Route
						path="/departments"
						element={
							<Department
								formDepartments={formDepartments}
								setFormDepartments={setFormDepartments}
								departments={departments}
								employees={employees}
								setDepartments={setDepartments}
								setFormData={setFormData}
								formData={formData}
								setEmployees={setEmployees}
							/>
						}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
