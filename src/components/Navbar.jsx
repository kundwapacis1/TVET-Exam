import { Link } from "react-router-dom"

function Navbar() {
    return (
        <div className="bg-blue-600 text-white p-4 flex gap-6">
            <Link to="/employee">Employee</Link>
            <Link to="/department" >Department</Link>
            <Link to="/Salary">Salary</Link>
            <Link to="/payroll">Reports</Link>
            <Link to="/">Logout</Link>
        </div>
    )
}
export default Navbar;