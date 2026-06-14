const DashboardCard = ({ title, value }) => {

  return (

    <div
      style={{
        flex: "1",
        minWidth: "200px",
        padding: "20px",
        borderRadius: "12px",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >

      <h4>{title}</h4>

      <h2>{value}</h2>

    </div>
  );
};

export default DashboardCard;