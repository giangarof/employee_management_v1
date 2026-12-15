const Dashboard = ({ employees, departments }) => {
	const totalEmployees = employees.length;
	const totalDepartments = departments.length;

	const activeEmployees = employees.filter(
		(employee) => employee.status === true,
	).length;

	const inactiveEmployees = employees.filter(
		(employee) => employee.status === false,
	).length;

	const unassignedEmployees = employees.filter(
		(employee) => employee.department === "",
	).length;

	const stats = [
		{
			title: "Total Employees",
			value: totalEmployees,
			description: "Registered employees",
			color: "primary",
		},
		{
			title: "Total Departments",
			value: totalDepartments,
			description: "Organizational units",
			color: "info",
		},
		{
			title: "Active Employees",
			value: activeEmployees,
			description: "Currently active",
			color: "success",
		},
		{
			title: "Unassigned Employees",
			value: unassignedEmployees,
			description: "Without a department",
			color: "warning",
		},
	];

	const activePercentage = totalEmployees
		? Math.round((activeEmployees / totalEmployees) * 100)
		: 0;

	return (
		<div className="container-fluid py-4">
			{/* Header */}
			<div className="mb-4">
				<h3 className="fw-bold mb-1">Dashboard</h3>
				<p className="text-secondary mb-0">
					Overview of your workforce and organization.
				</p>
			</div>

			{/* Statistics */}
			<div className="row g-4 mb-4">
				{stats.map((stat) => (
					<div className="col-12 col-sm-6 col-xl-3" key={stat.title}>
						<div className="card border-0 shadow-sm h-100">
							<div className="card-body p-4">
								<p className="text-secondary fw-medium mb-2">{stat.title}</p>

								<h2 className="fw-bold mb-2">{stat.value}</h2>

								<small className="text-secondary">{stat.description}</small>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Workforce overview */}
			<div className="row g-4">
				<div className="col-12 col-lg-6">
					<div className="card border-0 shadow-sm h-100">
						<div className="card-body p-4">
							<h5 className="fw-semibold mb-1">Workforce Overview</h5>

							<p className="text-secondary small mb-4">
								Employee employment status distribution.
							</p>

							<div className="d-flex justify-content-between mb-2">
								<span className="text-secondary">Active employees</span>
								<span className="fw-semibold">{activePercentage}%</span>
							</div>

							<div className="progress mb-4" style={{ height: "10px" }}>
								<div
									className="progress-bar bg-success"
									style={{ width: `${activePercentage}%` }}
								></div>
							</div>

							<div className="d-flex justify-content-between">
								<div>
									<h4 className="fw-bold mb-0">{activeEmployees}</h4>
									<small className="text-secondary">Active</small>
								</div>

								<div>
									<h4 className="fw-bold mb-0">{inactiveEmployees}</h4>
									<small className="text-secondary">Inactive</small>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Department overview */}
				<div className="col-12 col-lg-6">
					<div className="card border-0 shadow-sm h-100">
						<div className="card-body p-4">
							<h5 className="fw-semibold mb-1">Department Overview</h5>

							<p className="text-secondary small mb-3">
								Employee distribution across departments.
							</p>

							{departments.length === 0 ? (
								<p className="text-secondary text-center py-4 mb-0">
									No departments available.
								</p>
							) : (
								departments.map((department) => {
									const count = employees.filter(
										(employee) => employee.department === department.name,
									).length;

									return (
										<div
											key={department.id}
											className="d-flex justify-content-between align-items-center border-bottom py-3"
										>
											<span className="fw-medium">{department.name}</span>

											<span className="badge bg-light text-dark border">
												{count} employees
											</span>
										</div>
									);
								})
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
