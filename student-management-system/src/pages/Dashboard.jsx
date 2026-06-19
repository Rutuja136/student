import StudentCard from "../components/StudentCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="cards">
        <StudentCard title="Total Students" value="500" />
        <StudentCard title="Courses" value="12" />
        <StudentCard title="Teachers" value="35" />
        <StudentCard title="Departments" value="8" />
      </div>
    </div>
  );
}

export default Dashboard;