import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";


function Employee() {
    const [data, setData] = useState({
        firstName: "",
        lastname: "",
        position: "",
        department: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        await API.post("/employee", data)
        alert("Employee Added")
    }
    return (
        <>
            <Navbar />
            <div className="p-6">
                <h2 className="text-xl mb-4">Add Employee</h2>
                <form onSubmit={handleSubmit} className="grid gap-3 w-96">
                    <input
                        placeholder="First Name"
                        className="border p-2"
                        onChange={(e) => setData({ ...data, firstName: e.target.value })}
                    />
                    <input
                        placeholder="Last Name"
                        className="border p-2"
                        onChange={(e) => setData({ ...data, lastName: e.target.value })}
                    />
                    < input
                        placeholder="position"
                        className="border p-2"
                        onChange={(e) => setData({ ...data, position: e.target.value })}
                    />
                    <input
                        placeholder="Department"
                        className="border p-2"
                        onChange={(e) => setData({ ...data, department: e.target.value })}
                    />
                    <button className="bg-green-600 text-white p-2">
                        Save
                    </button>
                </form>
            </div>
        </>
    )
}
export default Employee;