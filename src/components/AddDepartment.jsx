import { useState } from "react";
const AddDepartment = ({
	formDepartments,
	setFormDepartments,
	setDepartments,
	onClose,
}) => {
	const handleChange = (e) => {
		e.preventDefault();
		// console.log(e.target.value);
		setFormDepartments((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const payload = {
			...formDepartments,
			id: crypto.randomUUID(),
		};
		setDepartments((prev) => [...prev, payload]);

		setFormDepartments({
			name: "",
		});
		onClose();
	};
	return (
		<>
			<div className="container py-4">
				<div className="card shadow-sm border-0">
					<div className="card-body p-4">
						<h4 className="mb-4">Add Department</h4>

						<form onSubmit={handleSubmit}>
							{/* Department Name */}
							<div className="mb-3">
								<label className="form-label">Department Name</label>

								<input
									type="text"
									name="name"
									className="form-control"
									placeholder="e.g. Engineering"
									value={formDepartments.name}
									onChange={handleChange}
									required
								/>
							</div>

							{/* Actions */}
							<div className="d-flex justify-content-end gap-2">
								<button type="submit" className="btn btn-primary">
									Add Department
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</>
	);
};

export default AddDepartment;
