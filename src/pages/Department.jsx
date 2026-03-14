import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Department() {
    const [code, setCode] = useState("")
    const [name, setName] = useState("")

    const submit = async (e) => {
        e.preventDefault()
        await API.post("/department", { code, name })
        alert("Department Added")
    }
    return (
        <>
            <Navbar />
            <div className="p-6">
                <h2 className="text-xl mb-4">Department</h2>
                <form onSubmit={submit} className="grid gap-3 w-80">
                    <input
                        placeholder="Department Code"
                        className="border p-2"
                        onChange={(e) => setCode(e.target.value)}
                    />
                    <input
                        placeholder="Department Name"
                        className="border p-2"
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button className="bg-blue-600 text-white p-2">
                        Save
                    </button>
                </form>
            </div>
        </>
    )
}
export default Department;