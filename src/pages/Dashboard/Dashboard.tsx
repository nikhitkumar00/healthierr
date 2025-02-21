import Cards from "./Cards";
import Chart from "./Chart";

function Dashboard() {
  return (
    <div className="flex-1 flex flex-col">
      <Cards />
      <Chart />
    </div>
  );
}

export default Dashboard;
