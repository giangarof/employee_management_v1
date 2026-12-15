import { useState } from "react";
import AddEmployee from "../components/AddEmployee";
import Employees from "../components/Employees";

const Employee = ({
	departments,
	formData,
	setFormData,
	setEmployees,
	employees,
}) => {
	const [modal, setModal] = useState(false);

	return (
		<>
			<div className="container py-4">
				{/* Header */}
				<div className="d-flex justify-content-between align-items-center mb-4">
					<div>
						<h2 className="mb-1">Employees</h2>
						<p className="text-muted mb-0">Manage your employees</p>
					</div>

					<button className="btn btn-primary" onClick={() => setModal(true)}>
						&#43; Add Employee
					</button>
				</div>

				{/* Employees list */}
				<Employees employees={employees} />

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
								<h5 className="modal-title">Add New Employee</h5>

								<button
									type="button"
									className="btn-close"
									onClick={() => setModal(false)}
								></button>
							</div>

							<div className="modal-body">
								<AddEmployee
									departments={departments}
									formData={formData}
									setFormData={setFormData}
									setEmployees={setEmployees}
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

export default Employee;
