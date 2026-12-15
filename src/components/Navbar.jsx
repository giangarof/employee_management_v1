import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
	const navLinks = [
		{ name: "Home", path: "/" },
		{ name: "Employees", path: "/employees" },
		{ name: "Departments", path: "/departments" },
	];

	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
			<div className="container">
				{/* Brand */}
				<Link className="navbar-brand fw-bold" to="/">
					Employee Management System
				</Link>

				{/* Hamburger button */}
				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarContent"
					aria-controls="navbarContent"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				{/* Navigation */}
				<div className="collapse navbar-collapse" id="navbarContent">
					<ul className="navbar-nav ms-auto mb-2 mb-lg-0">
						{navLinks.map((link) => (
							<li className="nav-item" key={link.path}>
								<NavLink
									to={link.path}
									end={link.path === "/"}
									className="nav-link"
								>
									{link.name}
								</NavLink>
							</li>
						))}
					</ul>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;
