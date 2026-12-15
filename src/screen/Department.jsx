import { useState } from "react";
import AddDepartment from "../components/AddDepartment";
import Departments from "../components/Departments";

const Department = ({
	formDepartments,
	setFormDepartments,
	departments,
	setDepartments,
	employees,
	setFormData,
	setEmployees,
	formData,
}) => {
	const [modal, setModal] = useState(false);

	return (
		<>
			<div className="container py-4">
				{/* Header */}
				<div className="d-flex justify-content-between align-items-center mb-4">
					<div>
						<h2 className="mb-1">Current Departments</h2>
						<p className="text-muted mb-0">Manage your departments</p>
					</div>

					<button className="btn btn-primary" onClick={() => setModal(true)}>
						&#43; Add Department
					</button>
				</div>

				{/* Employees list */}
				<Departments
					formData={formData}
					setEmployees={setEmployees}
					departments={departments}
					employees={employees}
					setFormData={setFormData}
				/>

				{/* Add Employee Modal */}
				<div
					className={`modal fade ${modal ? "show d-block" : ""}`}
					tabIndex="-1"
					style={{
						backgroundColor: modal ? "rgba(0,0,0,0.5)" : "transparent",
					}}
				>
					<div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title">Add New Department</h5>

								<button
									type="button"
									className="btn-close"
									onClick={() => setModal(false)}
								></button>
							</div>

							<div className="modal-body">
								<AddDepartment
									formDepartments={formDepartments}
									setFormDepartments={setFormDepartments}
									setDepartments={setDepartments}
									onClose={() => setModal(false)}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Department;
