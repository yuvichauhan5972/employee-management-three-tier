const API = '/api/employees';
const form = document.getElementById('employeeForm');
const tbody = document.getElementById('employees');
const message = document.getElementById('message');
const fields = ['name','email','department'];
async function request(url, options={}) {
  const response = await fetch(url, { headers: {'Content-Type':'application/json'}, ...options });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}
async function loadEmployees() {
  tbody.innerHTML = '<tr><td colspan="4">Loading...</td></tr>';
  try {
    const employees = await request(API);
    tbody.innerHTML = employees.length ? '' : '<tr><td colspan="4">No employees yet. Add your first employee above.</td></tr>';
    employees.forEach(emp => {
      const tr = document.createElement('tr');
      [emp.name, emp.email, emp.department].forEach(value => { const td=document.createElement('td'); td.textContent=value; tr.appendChild(td); });
      const actions=document.createElement('td');
      const edit=document.createElement('button'); edit.textContent='Edit'; edit.className='secondary'; edit.onclick=()=>editEmployee(emp);
      const del=document.createElement('button'); del.textContent='Delete'; del.className='delete'; del.onclick=()=>deleteEmployee(emp.id);
      actions.append(edit,del); tr.appendChild(actions); tbody.appendChild(tr);
    });
  } catch(e) { tbody.innerHTML=`<tr><td colspan="4">${e.message}</td></tr>`; }
}
function editEmployee(emp) { document.getElementById('employeeId').value=emp.id; fields.forEach(k=>document.getElementById(k).value=emp[k]); document.getElementById('formTitle').textContent='Edit employee'; document.getElementById('saveBtn').textContent='Update employee'; document.getElementById('cancelBtn').hidden=false; window.scrollTo({top:0,behavior:'smooth'}); }
function resetForm() { form.reset(); document.getElementById('employeeId').value=''; document.getElementById('formTitle').textContent='Add employee'; document.getElementById('saveBtn').textContent='Add employee'; document.getElementById('cancelBtn').hidden=true; }
form.addEventListener('submit',async e=>{e.preventDefault();message.textContent='';const id=document.getElementById('employeeId').value;const body=Object.fromEntries(fields.map(k=>[k,document.getElementById(k).value.trim()]));try{await request(id?`${API}/${id}`:API,{method:id?'PUT':'POST',body:JSON.stringify(body)});message.style.color='#167344';message.textContent=id?'Employee updated.':'Employee added.';resetForm();await loadEmployees();}catch(err){message.style.color='#b42318';message.textContent=err.message;}});
async function deleteEmployee(id){if(!confirm('Delete this employee?'))return;try{await request(`${API}/${id}`,{method:'DELETE'});loadEmployees();}catch(e){message.textContent=e.message;}}
document.getElementById('cancelBtn').onclick=resetForm;document.getElementById('refreshBtn').onclick=loadEmployees;loadEmployees();
