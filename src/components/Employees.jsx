const Employees = ({ employees }) => {
	if (employees.length === 0) {
		return (
			<div className="text-center py-5">
				<div className="mb-3">
					<i className="bi bi-building fs-1 text-secondary"></i>
				</div>
				<h5 className="fw-semibold">No employees yet</h5>
				<p className="text-secondary mb-0">
					Employees that you add will appear here
				</p>
			</div>
		);
	}
	return (
		<div className="row g-3">
			{employees.map((employee, index) => (
				<div className="col-md-6 col-lg-4" key={index}>
					<div className="card shadow-sm border-0">
						<div className="card-body">
							<h5>{employee.name}</h5>

							<p className="text-muted mb-1">{employee.role}</p>

							<p className="mb-1">
								Department:{" "}
								{employee.department ? employee.department : "Unnasigned"}
							</p>

							<p className="mb-2">Age: {employee.age}</p>

							<span
								className={`badge ${
									employee.status ? "bg-success" : "bg-secondary"
								}`}
							>
								{employee.status ? "Active" : "Inactive"}
							</span>
						</div>
					</div>
				</div>
			))}
		</div>
	);
};

export default Employees;
