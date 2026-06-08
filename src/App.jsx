import StudentCard from "./components/StudentCard";
import "./App.css";

function App() {
  return (
    <div className="container">

      <StudentCard
        name="Dinesh Pattanayak"
        roll="101"
        course="React JS"
        email="dinesh@gmail.com"
      />

      <StudentCard
        name="Ananya Pattnaik"
        roll="102"
        course="MERN Stack"
        email="Khusi@gmail.com"
      />

      <StudentCard
        name="Somesh"
        roll="103"
        course="Frontend Development"
        email="somesh@gmail.com"
      />

    </div>
  );
}

export default App;