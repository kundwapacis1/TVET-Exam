import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";


function Reports(){
    const [report, setReport] = useState([])

    useEffect(()=>{
        
    const fetchReport = async()=>{
        const res = await API.get("/payroll")
        setReport(res.data)
         }
        fetchReport()
    }, [])

   
    return (
        <>
        <Navbar />
        <div className="p-6">
            <h2 className="text-xl mb-4">Monthly Payroll</h2>
            <table className="border w-full">
                <thead className="bg-gray-200">
                    <tr>
                        <th>First Name</th>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Department</th>
                        <th>Net Salary</th>
                    </tr>
                </thead>
                <tbody>
                    {report.map((r)=>(
                        <tr key={r.id}>
                            <td>{r.firstName}</td>
                            <td>{r.lastname}</td>
                            <td>{r.position}</td>
                            <td>{r.department}</td>
                            <td>{r.netSalary}</td>
                            </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}
export default Reports;