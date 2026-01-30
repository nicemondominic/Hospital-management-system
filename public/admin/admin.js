const API = "http://localhost:3000/api";


function loadLoginHistory() {
  document.getElementById("title").innerText = "Login History";

  fetch(API + "/admin/login-history")
    .then(res => res.json())
    .then(data => {
      let html = `
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Login Time</th>
              </tr>
            </thead>
            <tbody>
      `;

      if (!data.length) {
        html += `<tr><td colspan="4">No login records</td></tr>`;
      }

      data.forEach(l => {
        html += `
          <tr>
            <td>${l.name}</td>
            <td>${l.role}</td>
            <td>${new Date(l.login_time).toLocaleString()}</td>
          </tr>
        `;
      });

      html += `
            </tbody>
          </table>
        </div>
      `;

      document.getElementById("data").innerHTML = html;
    });
}


function loadDoctors() {
  document.getElementById("title").innerText = "Doctors";

  fetch(API + "/admin/doctors")
    .then(res => res.json())
    .then(data => {
      let html = `
      <div class="table-wrapper">
        <table>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Fee</th>
             <th>Action</th>
          </tr>
      `;

      data.forEach(d => {
        html += `
          <tr>
            <td>${d.name}</td>
            <td>${d.specialization}</td>
            <td>${d.department}</td>
            <td>${d.contact_number}</td>
            <td>${d.fee}</td>
             <td>
        <button class="btn-edit" onclick="editDoctor(${d.id})">Edit</button>
      </td>
          </tr>
          </div>
        `;
      });

      html += "</table>";
      document.getElementById("data").innerHTML = html;
    });
} 

function editDoctor(id) {
  document.getElementById("data").innerHTML = `
        <div class="form-card">
          <h2>Edit Doctor</h2>

          <div class="form-grid">
            <div class="form-group">
              <label>Specialization</label>
              <input id="e_spec" >
            </div>

            <div class="form-group">
              <label>Department</label>
              <input id="e_dept">
            </div>

            <div class="form-group">
              <label>Phone</label>
              <input id="e_contact_number">
            </div>

            <div class="form-group">
              <label>Consultation Fee</label>
              <input id="e_fee">
            </div>
          </div>

          <div class="form-actions">
            <button onclick="updateDoctor(${id})">Update Doctor</button>
          </div>
        </div>
      `;
}

function updateDoctor(id) {
  fetch("/api/admin/update-doctor/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      specialization: e_spec.value,
      department: e_dept.value,
      contact_number: e_contact_number.value,
      fee: e_fee.value
    })
  }).then(() => loadDoctors());
}


function loadPatients() {
  document.getElementById("title").innerText = "Patients";

  fetch(API + "/admin/patients")
    .then(res => res.json())
    .then(data => {
      let html = `
      <div class="table-wrapper">
        <table>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Blood group</th>
            <th>Disease</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
      `;

      data.forEach(p => {
        html += `
          <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.gender}</td>
            <td>${p.contact_number}</td>
            <td>${p.blood_group}</td>
            <td>${p.disease}</td>
            <td>${p.address}</td>
            <td><button class="btn-edit" onclick="editPatient(${p.id})">Edit</button></td>
          </tr>
          </div>
          
        `;
      });

      html += "</table>";
      document.getElementById("data").innerHTML = html;
    });
}

function editPatient(id) {
      document.getElementById("data").innerHTML = `
        <div class="form-card">
          <h2>Edit Patient</h2>

          <div class="form-grid">
            <div class="form-group">
              <label>Age</label>
              <input id="e_age">
            </div>

            <div class="form-group">
              <label>Gender</label>
              <select id="e_gender">
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div class="form-group">
              <label>Contact Number</label>
              <input id="e_contact">
            </div>

            <div class="form-group">
              <label>Blood Group</label>
              <input id="e_blood">
            </div>

            <div class="form-group">
              <label>Disease</label>
              <input id="e_disease">
            </div>

            <div class="form-group">
              <label>Address</label>
              <textarea id="e_address"></textarea>
            </div>
          </div>

          <div class="form-actions">
            <button onclick="updatePatient(${id})">Update Patient</button>
          </div>
        </div>
      `;
      
   
}



function updatePatient(id) {
  fetch("/api/admin/update-patient/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      age: e_age.value,
      gender: e_gender.value,
      contact_number: e_contact.value,
      blood_group: e_blood.value,
      disease: e_disease.value,
      address: e_address.value
    })
  }).then(() => 
    loadPatients());
  
}


function loadAppointments() {
  document.getElementById("title").innerText = "Appointments";

  fetch(API + "/admin/appointments")
    .then(res => res.json())
    .then(data => {
      let html = `
      <div class="table-wrapper">
        <table>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
             <th>Action</th>
          </tr>
      `;

      data.forEach(a => {
        html += `
          <tr>
            <td>${a.patient}</td>
            <td>${a.doctor}</td>
            <td>${a.appointment_date}</td>
            <td>${a.appointment_time}</td>
            <td>${a.status}</td>
              <td>
        <button class="btn-edit" onclick="editAppointment(${a.id})">Edit</button>
      </td>
          </tr>
          </div>
        `;
      });

      html += "</table>";
      document.getElementById("data").innerHTML = html;
    });
}

function editAppointment(id) {
  document.getElementById("data").innerHTML = `
        <div class="form-card">
          <h2>Edit Appointment</h2>

          <div class="form-grid">
            <div class="form-group">
              <label>Doctor ID</label>
              <input id="e_doctor">
            </div>

            <div class="form-group">
              <label>Date</label>
              <input type="date" id="e_date">
            </div>

            <div class="form-group">
              <label>Time</label>
              <input type="time" id="e_time">
            </div>

            <div class="form-group">
              <label>Status</label>
              <select id="e_status">
                <option >Pending</option>
                <option >Approved</option>
                <option >Completed</option>
              </select>
            </div>
          </div>

          <div class="form-actions">
            <button onclick="updateAppointment(${id})">Update Appointment</button>
          </div>
        </div>
      `;
}

function updateAppointment(id) {
  fetch("/api/admin/update-appointment/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      doctor_id: e_doctor.value,
      appointment_date: e_date.value,
      appointment_time: e_time.value,
      status: e_status.value
    })
  }).then(() => loadAppointments());
}

function loadBills() {
  document.getElementById("title").innerText = "Billing";

  fetch(API + "/admin/bills")
    .then(res => res.json())
    .then(data => {
      let html = `
      <div class="table-wrapper">
        <table>
          <tr>
            <th>Patient</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Description</th>
             <th>Action</th>
          </tr>
      `;

      data.forEach(b => {
        html += `
          <tr>
            <td>${b.patient}</td>
            <td>${b.amount}</td>
            <td>${b.payment_status}</td>
            <td>${b.description}</td>
             <td>
        <button class="btn-edit" onclick="editBill(${b.id})">Edit</button>
        <button class="btn-edit" onclick="viewInvoice(${b.id})">Invoice</button>

      </td>
          </tr>
          </div>
        `;
      });

      html += "</table>";
      document.getElementById("data").innerHTML = html;
    });
}

function editBill(id) {
  document.getElementById("data").innerHTML = `
        <div class="form-card">
          <h2>Edit Bill</h2>

          <div class="form-grid">
            <div class="form-group">
              <label>Amount</label>
              <input id="e_amount">
            </div>

            <div class="form-group">
              <label>Status</label>
              <select id="e_status">
                <option >Paid</option>
                <option >Unpaid</option>
              </select>
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea id="e_description"></textarea>
            </div>
          </div>

          <div class="form-actions">
            <button onclick="updateBill(${id})">Update Bill</button>
          </div>
        </div>
      `;
}

function updateBill(id) {
  fetch("/api/admin/update-bill/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: e_amount.value,
      payment_status: e_status.value,
      description: e_description.value
    })
  }).then(() => loadBills());
}


function viewInvoice(id) {
  fetch(API + "/admin/bill/" + id)
    .then(res => {
      if (!res.ok) throw new Error("Invoice fetch failed");
      return res.json();
    })
    .then(b => {
      const win = window.open("", "_blank");

      win.document.write(`
        <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: Arial; padding: 30px; }
            .invoice-box {
              max-width: 700px;
              margin: auto;
              border: 1px solid #ddd;
              padding: 20px;
            }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; }
            td { padding: 8px; }
            .right { text-align: right; }
            .total { font-size: 18px; font-weight: bold; }
            button { margin-top: 20px; padding: 10px 15px; }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <h2>MHS Hospital Invoice</h2>

            <table>
              <tr>
                <td><strong>Invoice ID:</strong> ${b.id}</td>
                <td class="right"><strong>Date:</strong> ${new Date().toLocaleDateString()}</td>
              </tr>
              <tr>
                <td><strong>Patient:</strong> ${b.patient_name}</td>
                <td class="right"><strong>Contact:</strong> ${b.contact_number}</td>
              </tr>
            </table>

            <hr>

            <table>
              <tr>
                <td>Description</td>
                <td class="right">${b.description || "-"}</td>
              </tr>
              <tr>
                <td>Status</td>
                <td class="right">${b.payment_status}</td>
              </tr>
              <tr class="total">
                <td>Total</td>
                <td class="right">₹ ${b.amount}</td>
              </tr>
            </table>

            <center>
              <button onclick="window.print()">Print / Save as PDF</button>
            </center>
          </div>
        </body>
        </html>
      `);

      win.document.close();
    })
    .catch(err => {
      console.error(err);
      alert("Unable to load invoice");
    });
}


function showAddDoctor() {
  document.getElementById("title").innerText = "Add Doctor";
  document.getElementById("data").innerHTML = `
    <div class="form-card">
      <h2>Add Doctor</h2>

      <div class="form-grid">
        <div class="form-group">
          <label>Doctor Name</label>
          <input id="d_name">
        </div>

        <div class="form-group">
          <label>Email</label>
          <input id="d_email">
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" id="d_password">
        </div>

        <div class="form-group">
          <label>Specialization</label>
          <input id="d_spec">
        </div>

        <div class="form-group">
          <label>Department</label>
          <input id="d_dept">
        </div>

        <div class="form-group">
          <label>Phone</label>
          <input id="d_contact_number">
        </div>

        <div class="form-group">
          <label>Consultation Fee</label>
          <input id="d_fee">
        </div>
      </div>

      <div class="form-actions">
        <button onclick="addDoctor()">Save Doctor</button>
      </div>
    </div>
  `;
}

function addDoctor() {
  fetch(API + "/admin/add-doctor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: d_name.value,
      email: d_email.value,
      password: d_password.value,
      specialization: d_spec.value,
      department: d_dept.value,
      contact_number: d_contact_number.value,
      fee: d_fee.value
    })
  }).then(() => loadDoctors());
}

function showAddPatient() {
  document.getElementById("title").innerText = "Add Patient";

  document.getElementById("data").innerHTML = `
    <div class="form-card">
      <h2>Add Patient</h2>

      <div class="form-grid">
        <div class="form-group">
          <label>Patient Name</label>
          <input id="p_name">
        </div>

        <div class="form-group">
          <label>Email</label>
          <input id="p_email">
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" id="p_password">
        </div>

        <div class="form-group">
          <label>Age</label>
          <input id="p_age">
        </div>

        <div class="form-group">
          <label>Gender</label>
          <select id="p_gender">
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <div class="form-group">
          <label>Contact Number</label>
          <input id="p_contact">
        </div>

        <div class="form-group">
          <label>Blood Group</label>
          <input id="p_blood">
        </div>

        <div class="form-group">
          <label>Disease</label>
          <input id="p_disease">
        </div>

        <div class="form-group">
          <label>Address</label>
          <textarea id="p_address"></textarea>
        </div>
      </div>

      <div class="form-actions">
        <button onclick="addPatient()">Save Patient</button>
      </div>
    </div>
  `;
  
}


function addPatient() {
  fetch("/api/admin/add-patient", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: p_name.value,
      email: p_email.value,
      password: p_password.value,
      age: p_age.value,
      gender: p_gender.value,
      contact_number: p_contact.value,
      blood_group: p_blood.value,
      disease: p_disease.value,
      address: p_address.value
    })
  }).then(() => loadPatients());
}


function showAddAppointment() {
  document.getElementById("title").innerText = "Add Appointment";
  document.getElementById("data").innerHTML =  `
    <div class="form-card">
      <h2>Add Appointment</h2>

      <div class="form-grid">
        <div class="form-group">
          <label>Patient ID</label>
          <input id="a_patient">
        </div>

        <div class="form-group">
          <label>Doctor ID</label>
          <input id="a_doctor">
        </div>

        <div class="form-group">
          <label>Date</label>
          <input type="date" id="a_date">
        </div>

        <div class="form-group">
          <label>Time</label>
          <input type="time" id="a_time">
        </div>
      </div>

      <div class="form-actions">
        <button onclick="addAppointment()">Save Appointment</button>
      </div>
    </div>
  `;
}

function addAppointment() {
  fetch(API + "/appointments/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patient_id: a_patient.value,
      doctor_id: a_doctor.value,
      date: a_date.value,
      time: a_time.value
    })
  }).then(() => loadAppointments());
}

function showAddBill() {
  document.getElementById("title").innerText = "Add Bill";
  document.getElementById("data").innerHTML = `
    <div class="form-card">
      <h2>Add Bill</h2>

      <div class="form-grid">
        <div class="form-group">
          <label>Patient ID</label>
          <input id="b_patient">
        </div>

        <div class="form-group">
          <label>Amount</label>
          <input id="b_amount">
        </div>

        <div class="form-group">
          <label>Status</label>
          <select id="b_status">
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
          </select>
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea id="b_description"></textarea>
        </div>
      </div>

      <div class="form-actions">
        <button onclick="addBill()">Save Bill</button>
      </div>
    </div>
  `;
}

function addBill() {
  fetch(API + "/admin/add-bill", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patient_id: b_patient.value,
      amount: b_amount.value,
      payment_status: b_status.value,
      description: b_description.value
    })
  }).then(() => loadBills());
}
