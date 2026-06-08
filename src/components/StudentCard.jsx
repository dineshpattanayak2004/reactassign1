import "./StudentCard.css";

function StudentCard(props) {
  return (
    <div className="card">
      <div className="avatar">
        {props.name.charAt(0)}
      </div>

      <h2>{props.name}</h2>

      <p><strong>Roll No:</strong> {props.roll}</p>
      <p><strong>Course:</strong> {props.course}</p>
      <p><strong>Email:</strong> {props.email}</p>

      <button>View Profile</button>
    </div>
  );
}

export default StudentCard;