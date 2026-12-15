import Dashboard from "../components/Dashboard";

const Home = ({ employees, departments }) => {
	return (
		<>
			<Dashboard employees={employees} departments={departments} />
		</>
	);
};

export default Home;
