import { useState } from "react";

const AddEmployee = ({
	departments,
	formData,
	setFormData,
	setEmployees,
	onClose,
}) => {
	const [certInput, setCertInput] = useState("");

	const handleChange = (e) => {
		e.preventDefault();
		// console.log(e.target.value, e.target.name, e.target.checked);

		setFormData((prev) => {
			const updatedValue =
				e.target.type === "checkbox" ? e.target.checked : e.target.value;

			const updatedData = {
				...prev,
				[e.target.name]: updatedValue,
			};

			// No department means employee must be inactive
			if (e.target.name === "department" && e.target.value === "") {
				updatedData.status = false;
			}

			// Prevent activating an employee without a department
			if (
				e.target.name === "status" &&
				prev.department === "" &&
				e.target.checked
			) {
				updatedData.status = false;
			}

			return updatedData;
		});
	};

	const addCert = () => {
		// e.preventDefault();
		if (!certInput.trim()) return;

		setFormData((prev) => ({
			...prev,
			certs: [...prev.certs, certInput.trim()],
		}));
		setCertInput("");
	};
	const removeCert = (index) => {
		// filter all but the selected index
		const cert = formData.certs.filter((_, i) => i !== index);
		// console.log(cert);

		setFormData((prev) => ({
			...prev,
			certs: cert,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const payload = {
			...formData,
			id: crypto.randomUUID(),
			age: Number(formData.age),
			salary: parseSalary(formData.salary),
		};

		setEmployees((prev) => [...prev, payload]);
		// console.log(payload);
		setFormData({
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
		onClose();
	};

	const parseSalary = (value) => {
		if (!value) return "";

		// Remove currency symbols and spaces
		let salary = value.replace(/[^\d.,-]/g, "");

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
		<>
			{" "}
			<div className="container py-5">
				<div className="card shadow-sm border-0">
					<div className="card-body p-4">
						<h2 className="mb-4">Employee Information</h2>

						<form onSubmit={handleSubmit}>
							{/* BASIC INFORMATION */}
							<h5 className="border-bottom pb-2 mb-3">Basic Information</h5>

							<div className="row mb-3">
								<div className="col-md-8">
									<label className="form-label">Full Name</label>
									<input
										type="text"
										name="name"
										className="form-control"
										placeholder="Enter full name"
										value={formData.name}
										onChange={handleChange}
										required
									/>
								</div>

								<div className="col-md-4">
									<label className="form-label">Age</label>
									<input
										type="number"
										name="age"
										className="form-control"
										min="0"
										value={formData.age}
										onChange={handleChange}
										required
									/>
								</div>
							</div>

							{/* EDUCATION */}
							<h5 className="border-bottom pb-2 mb-3 mt-4">Education</h5>

							<div className="mb-3">
								<label className="form-label">Degree</label>
								<select
									name="degree"
									className="form-select"
									value={formData.degree}
									onChange={handleChange}
									required
								>
									<option value="">Select degree</option>
									<option value="High School">High School</option>
									<option value="Associate">Associate</option>
									<option value="Bachelor">Bachelor</option>
									<option value="Master">Master</option>
									<option value="Doctorate">Doctorate</option>
									<option value="Other">Other</option>
								</select>
							</div>

							<div className="mb-3">
								<label className="form-label">Degree Title</label>
								<input
									type="text"
									name="degree_title"
									className="form-control"
									placeholder="e.g. Computer Science"
									value={formData.degree_title}
									onChange={handleChange}
								/>
							</div>

							{/* CERTIFICATIONS */}
							<div className="mb-3">
								<label className="form-label">Certifications</label>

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
									{formData.certs.map((cert, index) => (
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

							{/* WORK INFORMATION */}
							<h5 className="border-bottom pb-2 mb-3 mt-4">Work Information</h5>

							<div className="row mb-3">
								<div className="col-md-6">
									<label className="form-label">Department</label>

									<select
										name="department"
										className="form-select"
										value={formData.department}
										onChange={handleChange}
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
									<label className="form-label">Role</label>
									<input
										type="text"
										name="role"
										className="form-control"
										placeholder="e.g. Software Developer"
										value={formData.role}
										onChange={handleChange}
										disabled={formData.department == ""}
									/>
								</div>
							</div>

							<div className="row mb-3">
								<div className="col-md-6">
									<label className="form-label">Salary</label>
									<input
										inputMode="decimal"
										type="text"
										name="salary"
										className="form-control"
										placeholder="Enter salary"
										min="0"
										value={formData.salary}
										onChange={handleChange}
										disabled={formData.department == ""}
									/>
								</div>

								<div className="col-md-6">
									<label className="form-label d-block">
										Employment Status
									</label>

									<div className="form-check form-switch mt-2">
										<input
											id="status"
											type="checkbox"
											name="status"
											className="form-check-input"
											role="switch"
											disabled={formData.department === ""}
											checked={formData.status}
											onChange={handleChange}
										/>

										<label className="form-check-label" htmlFor="status">
											{formData.status ? "Active" : "Inactive"}
										</label>
									</div>
								</div>
							</div>

							{/* SUBMIT */}
							<div className="d-flex justify-content-end gap-2 mt-4">
								<button
									type="reset"
									className="btn btn-outline-secondary"
									onClick={() => {
										setFormData({
											name: "",
											age: 0,
											degree: "",
											degree_title: "",
											certs: [],
											department: "",
											role: "",
											salary: "",
											status: false,
										});
										setCertInput("");
									}}
								>
									Reset
								</button>

								<button type="submit" className="btn btn-primary px-4">
									Save Employee
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</>
	);
};

export default AddEmployee;
