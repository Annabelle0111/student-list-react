const NigerianStates = () => {
  const states = [
    "Lagos",
    "Abuja",
    "Akwa Ibom",
    "Kano",
    "Kaduna",
    "Rivers",
    "Enugu",
    "Oyo",
  ];

  return (
    <div className="card">
      <h2>Nigerian States</h2>

      <ul>
        {states.map((state, index) => (
          <li key={index}>{state}</li>
        ))}
      </ul>
    </div>
  );
};

export default NigerianStates;