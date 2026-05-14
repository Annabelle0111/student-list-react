const StudentBadge = ({ name, score }) => {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>
        Result: {score >= 70 ? "Excellent Student" : "Keep Improving"}
      </p>

      {score >= 90 && <span className="badge">Top Student</span>}
    </div>
  );
};

export default StudentBadge;