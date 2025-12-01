import { useNavigate } from "react-router";


const NavBar = () => {
    const navigate = useNavigate();
    return (
        <nav style={{ background: "lightblue", padding: "1rem" }}>
            <h1>ToDo App</h1>
            <button onClick={() => { navigate("/new")}}>
            + New Task
            </button>
        </nav>
    );
};

export default NavBar;