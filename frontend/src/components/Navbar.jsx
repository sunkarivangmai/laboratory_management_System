// const Navbar = () => {
//   return (
//     <div
//       style={{
//         height: "60px",
//         borderBottom: "1px solid #ddd",
//         padding: "15px",
//       }}
//     >
//       Diagnostic Laboratory Management System
//     </div>
//   );
// };

// export default Navbar;
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <div
      style={{
        height: "60px",
        borderBottom: "1px solid #ddd",
        padding: "15px",
      }}
    >

      Diagnostic Laboratory Management System

      <button
        onClick={logout}
        style={{
          float: "right",
        }}
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;