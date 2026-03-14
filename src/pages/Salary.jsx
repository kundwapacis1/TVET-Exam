import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import API from "../services/api"

function Salary(){

const [salaries,setSalaries] = useState([])
const [form,setForm] = useState({
department:"",
grossSalary:"",
deduction:""
})

useEffect(()=>{

const fetchData = async()=>{
const res = await API.get("/salary")
setSalaries(res.data)
}

fetchData()

},[])

const addSalary = async(e)=>{
e.preventDefault()
await API.post("/salary",form)

const res = await API.get("/salary")
setSalaries(res.data)
}

const deleteSalary = async(id)=>{
await API.delete(`/salary/${id}`)

const res = await API.get("/salary")
setSalaries(res.data)
}

return(
<>
<Navbar/>

<div className="p-6">

<h2 className="text-xl mb-4">Salary</h2>

<form onSubmit={addSalary} className="flex gap-3 mb-6">

<input
placeholder="Department"
className="border p-2"
value={form.department}
onChange={(e)=>setForm({...form,department:e.target.value})}
/>

<input
placeholder="Gross Salary"
className="border p-2"
value={form.grossSalary}
onChange={(e)=>setForm({...form,grossSalary:e.target.value})}
/>

<input
placeholder="Deduction"
className="border p-2"
value={form.deduction}
onChange={(e)=>setForm({...form,deduction:e.target.value})}
/>

<button className="bg-green-600 text-white px-4">
Add
</button>

</form>

<table className="border w-full">

<thead className="bg-gray-200">
<tr>
<th>Department</th>
<th>Gross</th>
<th>Deduction</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{salaries.map((s)=>(
<tr key={s.id}>

<td>{s.department}</td>
<td>{s.grossSalary}</td>
<td>{s.deduction}</td>

<td>
<button
onClick={()=>deleteSalary(s.id)}
className="bg-red-500 text-white px-3"
>
Delete
</button>
</td>

</tr>
))}

</tbody>

</table>

</div>
</>
)
}

export default Salary
