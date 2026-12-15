import { useState } from "react";

const Departments = ({
	setEmployees,
	departments,
	employees,
	// setFormData,
	// formData,
}) => {
	const [modal, setModal] = useState(false);
	const [modalUpdateTheEmployee, setModalUpdateTheEmployee] = useState(false);
	const [selectedDepartment, setSelectedDepartment] = useState(null);
	const [selectedEmployees, setSelectedEmployees] = useState([]);
	const [employeeToUpdate, setEmployeeToUpdate] = useState(null);
	const [certInput, setCertInput] = useState("");
	// console.log(employees);
	if (departments.length === 0) {
		return (
			<div className="text-center py-5">
				<div className="mb-3">
					<i className="bi bi-building fs-1 text-secondary"></i>
				</div>
				<h5 className="fw-semibold">No departments yet</h5>
				<p className="text-secondary mb-0">
					Departments you create will appear here.
				</p>
			</div>
		);
	}

	const modalAddEmployee = (department) => {
		setSelectedDepartment(department);

		const assignedEmployees = employees
			.filter((employee) => employee.department === department.name)
			.map((employee) => employee.id);

		setSelectedEmployees(assignedEmployees);

		setModal(true);
	};

	const handleEmployeeSelection = (employeeId) => {
		setSelectedEmployees((prev) =>
			prev.includes(employeeId)
				? prev.filter((id) => id !== employeeId)
				: [...prev, employeeId],
		);
	};

	const handleAssignEmployees = () => {
		setEmployees((prev) =>
			prev.map((employee) => {
				if (selectedEmployees.includes(employee.id)) {
					return {
						...employee,
						status: true,
						department: selectedDepartment.name,
					};
				}

				// Employee was in this department but is now unchecked
				if (employee.department === selectedDepartment.name) {
					return {
						...employee,
						status: false,
						department: "",
					};
				}

				// Leave everyone else unchanged
				return employee;
			}),
		);

		setModal(false);
	};
	// const totalLength = employees.filter((x) => x.department === "");
	// console.log(totalLength.length)

	const retrieve_total_length = (department_name) => {
		const total = employees.filter((x) => x.department === department_name);
		// console.log(total.length);
		return total.length;
	};

	const modalUpdateEmployee = (employee) => {
		// alert(employee);
		console.log(employee);
		setModal(false);
		setEmployeeToUpdate({ ...employee });
		setModalUpdateTheEmployee(true);
	};

	const addCert = () => {
		// e.preventDefault();
		if (!certInput.trim()) return;

		setEmployeeToUpdate((prev) => ({
			...prev,
			certs: [...prev.certs, certInput.trim()],
		}));
		setCertInput("");
	};
	const removeCert = (index) => {
		// filter all but the selected index
		const cert = employeeToUpdate.certs.filter((_, i) => i !== index);
		console.log(cert);

		setEmployeeToUpdate((prev) => ({
			...prev,
			certs: cert,
		}));
	};

	const handleUpdateTheEmployee = (e) => {
		e.preventDefault();

		const payload = {
			...employeeToUpdate,
			age: Number(employeeToUpdate.age),
			salary: parseSalary(employeeToUpdate.salary),
		};
		setEmployees((prev) =>
			prev.map((employee) => (employee.id === payload.id ? payload : employee)),
		);
		setEmployeeToUpdate({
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
		setModalUpdateTheEmployee(false);
		onClose()
	};

	const parseSalary = (value) => {
		if (!value) return "";

		// Remove currency symbols and spaces
		let salary = String(value).replace(/[^\d.,-]/g, "");

		// If both separators exist, the last one is
		// assumed to be the decimal separator
		if (salary.includes(".") && salary.includes(",")) {
			const lastDot = salary.lastIndexOf(".");
			const lastComma = salary.lastIndexOf(",");

			const decimalSeparator = lastDot > lastComma ? "." : ",";

			const thousandsSeparator = decimalSeparator === "." ? "," : ".";

			salary = salary
				.replaceAll(thousandsSeparator, "")
				.replace(decimalSeparator, ".");
		} else {
			// If one separator has exactly 3 digits
			// after it, assume it is a thousands separator
			salary = salary.replace(/[.,](?=\d{3}(?:$))/, "");

			// Remaining comma is treated as decimal
			salary = salary.replace(",", ".");
		}

		const result = Number(salary);

		return Number.isFinite(result) ? result : "";
	};

	return (
		<div className="row g-3">
			{departments.map((department) => (
				<div className="col-12 col-md-6 col-xl-4" key={department.id}>
					<div className="card h-100 border-0 shadow-sm rounded-4">
						<div className="card-body p-4 d-flex flex-column">
							{/* Department header */}
							<div className="d-flex justify-content-between align-items-start mb-3">
								<div>
									<span className="text-uppercase text-secondary small fw-semibold">
										Department
									</span>

									<h5 className="fw-bold mt-1 mb-0">{department.name}</h5>
								</div>

								<span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
									{retrieve_total_length(department.name)} employees
								</span>
							</div>

							{/* Employee summary */}
							<div className="bg-light rounded-3 p-3 mb-4">
								<div className="text-secondary small mb-1">Total employees</div>

								<div className="d-flex align-items-baseline gap-2">
									<h3 className="fw-bold mb-0">
										{retrieve_total_length(department.name)}
									</h3>

									<span className="text-secondary small">
										assigned to this department
									</span>
								</div>
							</div>

							{/* Actions */}
							<div className="mt-auto pt-3 border-top d-flex gap-2">
								<button
									className="btn btn-primary flex-grow-1"
									type="button"
									onClick={() => modalAddEmployee(department)}
								>
									Manage employees
								</button>
							</div>
						</div>
					</div>
				</div>
			))}

			{/* Modal to add employees */}
			{modal && (
				<>
					<div
						className="modal fade show d-block"
						tabIndex="-1"
						style={{ zIndex: 1055 }}
					>
						<div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
							<div className="modal-content border-0 shadow-lg">
								<div className="modal-header bg-white">
									<div>
										<h5 className="modal-title fw-semibold">Add Employees</h5>
										<p className="text-secondary small mb-0">
											Select employees to add/remove to this department.
										</p>
									</div>

									<button
										type="button"
										className="btn-close"
										onClick={() => setModal(false)}
									/>
								</div>

								<div className="modal-body bg-white">
									{employees.length === 0 ? (
										<p className="text-center text-secondary py-4 mb-0">
											No employees available.
										</p>
									) : (
										<div className="list-group">
											{employees.map((employee) => (
												<div
													key={employee.id}
													className="list-group-item d-flex align-items-center gap-3 py-3"
												>
													<label
														className="d-flex align-items-center gap-3 flex-grow-1"
														style={{ cursor: "pointer", minWidth: 0 }}
													>
														<input
															className="form-check-input mt-0"
															type="checkbox"
															value={employee.id}
															checked={selectedEmployees.includes(employee.id)}
															onChange={() =>
																handleEmployeeSelection(employee.id)
															}
														/>

														<div className="d-flex align-items-start gap-3 flex-grow-1 min-width-0">
															<div className="flex-grow-1 min-width-0">
																<div className="d-flex align-items-center gap-2 mb-1">
																	<span className="fw-semibold">
																		{employee.name}
																	</span>

																	<span
																		className={`badge rounded-pill ${
																			employee.status
																				? "bg-success-subtle text-success"
																				: "bg-secondary-subtle text-secondary"
																		}`}
																	>
																		{employee.status ? "Active" : "Inactive"}
																	</span>
																</div>

																<div className="text-secondary small">
																	Department:{" "}
																	{employee.department || "Unassigned"}
																</div>

																<div className="text-secondary small">
																	Role: {employee.role || "No role assigned"}
																</div>

																<div className="text-secondary small">
																	Degree: {employee.degree || "Not specified"} -{" "}
																	{employee.degree_title || "No degree title"}
																</div>

																<div className="text-secondary small">
																	Certs:{" "}
																	{employee.certs?.length
																		? employee.certs.join(", ")
																		: "None"}
																</div>
															</div>

															<div className="text-end flex-shrink-0">
																<div className="fw-semibold">
																	{employee.salary != null
																		? `$${Number(employee.salary).toLocaleString()}`
																		: "—"}
																</div>
																<div className="text-secondary small">
																	Salary
																</div>
															</div>
														</div>
													</label>

													<button
														type="button"
														className="btn btn-sm btn-outline-primary px-3 flex-shrink-0"
														onClick={() => modalUpdateEmployee(employee)}
													>
														Edit
													</button>
												</div>
											))}
										</div>
									)}
								</div>

								<div className="modal-footer bg-white">
									<button
										className="btn btn-light"
										onClick={() => setModal(false)}
									>
										Cancel
									</button>

									<button
										className="btn btn-primary"
										onClick={handleAssignEmployees}
									>
										Save changes: {selectedEmployees.length}
									</button>
								</div>
							</div>
						</div>
					</div>

					<div
						className="modal-backdrop fade show"
						style={{
							zIndex: 1050,
							backgroundColor: "rgba(0, 0, 0, 0.75)",
						}}
					></div>
				</>
			)}

			{/* MODAL TO UPDATE EMPLOYEE */}
			{modalUpdateTheEmployee && (
				<>
					<div
						className="modal fade show d-block"
						tabIndex="-1"
						style={{ zIndex: 1055 }}
					>
						<div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
							<div className="modal-content border-0 shadow-lg">
								{/* HEADER */}
								<div className="modal-header bg-white">
									<div>
										<h5 className="modal-title fw-semibold">Update Employee</h5>
										<p className="text-secondary small mb-0">
											Update employee information and employment details.
										</p>
									</div>

									<button
										type="button"
										className="btn-close"
										onClick={() => setModalUpdateTheEmployee(false)}
									/>
								</div>

								{/* BODY */}
								<div className="modal-body bg-white p-4">
									{/* PERSONAL INFORMATION */}

									<h6 className="fw-semibold mb-3">Personal Information</h6>

									<div className="row g-3 mb-4">
										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Full Name
											</label>
											<input
												type="text"
												className="form-control"
												value={employeeToUpdate.name || ""}
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														name: e.target.value,
													})
												}
											/>
										</div>

										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Status
											</label>
											<div className="form-check form-switch mt-2">
												<input
													id="status"
													type="checkbox"
													name="status"
													className="form-check-input"
													role="switch"
													disabled={employeeToUpdate.department === ""}
													checked={employeeToUpdate.status}
													onChange={(e) =>
														setEmployeeToUpdate({
															...employeeToUpdate,
															status: e.target.type === "checkbox" ? e.target.checked : e.target.value
														})
													}
												/>

												<label className="form-check-label" htmlFor="status">
													{employeeToUpdate.status ? "Active" : "Inactive"}
												</label>
											</div>
										</div>
									</div>

									<hr className="text-secondary opacity-25" />

									{/* EMPLOYMENT DETAILS */}
									<h6 className="fw-semibold mb-3">Employment Details</h6>

									<div className="row g-3 mb-4">
										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Department
											</label>
											<select
												name="department"
												className="form-select"
												value={employeeToUpdate.department}
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														department: e.target.value,
													})
												}
											>
												<option value="">
													{departments.length === 0
														? "No departments available"
														: "Select a department"}
												</option>

												{departments.map((department) => (
													<option key={department.id} value={department.name}>
														{department.name}
													</option>
												))}
											</select>
										</div>

										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Role
											</label>
											<input
												type="text"
												className="form-control"
												value={employeeToUpdate.role || ""}
												disabled={employeeToUpdate.department === ""}
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														role: e.target.value,
													})
												}
											/>
										</div>

										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Salary
											</label>
											<input
												type="number"
												className="form-control"
												value={employeeToUpdate.salary ?? ""}
												disabled={employeeToUpdate.department === ""}
												
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														salary: e.target.value,
													})
												}
											/>
										</div>
									</div>

									<hr className="text-secondary opacity-25" />

									{/* EDUCATION */}
									<h6 className="fw-semibold mb-3">
										Education & Certifications
									</h6>

									<div className="row g-3 mb-4">
										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Degree
											</label>
											<input
												type="text"
												className="form-control"
												value={employeeToUpdate.degree || ""}
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														degree: e.target.value,
													})
												}
											/>
										</div>

										<div className="col-md-6">
											<label className="form-label small fw-semibold">
												Degree Title
											</label>
											<input
												type="text"
												className="form-control"
												value={employeeToUpdate.degree_title || ""}
												onChange={(e) =>
													setEmployeeToUpdate({
														...employeeToUpdate,
														degree_title: e.target.value,
													})
												}
											/>
										</div>

										<div className="col-12">
											<label className="form-label small fw-semibold">
												Certifications
											</label>
											<div className="input-group mb-2">
												<input
													type="text"
													className="form-control"
													placeholder="Enter certification"
													value={certInput}
													onChange={(e) => setCertInput(e.target.value)}
													onKeyDown={(e) => {
														if (e.key === "Enter") {
															e.preventDefault();
															addCert();
														}
													}}
												/>

												<button
													type="button"
													className="btn btn-outline-primary"
													onClick={addCert}
												>
													Add
												</button>
											</div>
											<div className="d-flex flex-wrap gap-2">
												{employeeToUpdate.certs.map((cert, index) => (
													<span
														key={index}
														className="badge bg-primary d-flex align-items-center gap-2 p-2"
													>
														{cert}

														<button
															type="button"
															className="btn-close btn-close-white"
															aria-label={`Remove ${cert}`}
															onClick={() => removeCert(index)}
														/>
													</span>
												))}
											</div>
										</div>
									</div>
								</div>

								{/* FOOTER */}
								<div className="modal-footer bg-white">
									<button
										type="button"
										className="btn btn-light"
										onClick={() => setModalUpdateTheEmployee(false)}
									>
										Cancel
									</button>

									<button
										type="button"
										className="btn btn-primary px-4"
										onClick={handleUpdateTheEmployee}
									>
										Save Changes
									</button>
								</div>
							</div>
						</div>
					</div>

					<div
						className="modal-backdrop fade show"
						style={{
							zIndex: 1050,
							backgroundColor: "rgba(0, 0, 0, 0.75)",
						}}
					></div>
				</>
			)}
		</div>
	);
};

export default Departments;
