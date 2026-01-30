const API = "http://localhost:3000/api";

function getPatientId(callback) {
  const userId = localStorage.getItem("user_id");

  fetch(API + "/patient/patient-id/" + userId)
    .then(res => res.json())
    .then(data => {
      if (!data.patient_id) {
        document.getElementById("data").innerHTML =
          "<p>Patient profile not found</p>";
        return;
      }
      callback(data.patient_id);
    })
    .catch(() => {
      document.getElementById("data").innerHTML =
        "<p>Error loading patient profile</p>";
    });
}


function loadProfile() {
  document.getElementById("title").innerText = "My Profile";

  getPatientId(patientId => {
    fetch(API + "/patient/profile/" + patientId)
      .then(res => res.json())
      .then(p => {
        document.getElementById("data").innerHTML = `
          <div class="card">
            <h3>Name</h3><p>${p.name}</p>
            <h3>Email</h3><p>${p.email}</p>
            <h3>Contact</h3><p>${p.contact_number}</p>
            <h3>Blood Group</h3><p>${p.blood_group}</p>
            <h3>Disease</h3><p>${p.disease}</p>
            <h3>Address</h3><p>${p.address}</p>
          </div>
        `;
      });
  });
}


  function loadMyAppointments() {
  document.getElementById("title").innerText = "My Appointments";

  getPatientId(patientId => {
    fetch(API + "/patient/appointments/" + patientId)
      .then(res => res.json())
      .then(data => {
        let html = `
          <div class="table-wrapper">
            <table>
              <tr>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
        `;

        if (!data.length) {
          html += `<tr><td colspan="4">No appointments</td></tr>`;
        }

        data.forEach(a => {
          html += `
            <tr>
              <td>${a.doctor}</td>
              <td>${a.appointment_date}</td>
              <td>${a.appointment_time}</td>
              <td>${a.status}</td>
            </tr>
          `;
        });

        html += "</table></div>";
        document.getElementById("data").innerHTML = html;
      });
  });
}


function loadMyBills() {
  document.getElementById("title").innerText = "My Bills";

  getPatientId(patientId => {
    fetch(API + "/patient/bills/" + patientId)
      .then(res => res.json())
      .then(data => {
        let html = `
          <div class="table-wrapper">
            <table>
              <tr>
                <th>Amount</th>
                <th>Status</th>
                <th>Description</th>
              </tr>
        `;

        if (!data.length) {
          html += `<tr><td colspan="3">No bills</td></tr>`;
        }

        data.forEach(b => {
          html += `
            <tr>
              <td>₹ ${b.amount}</td>
              <td>${b.payment_status}</td>
              <td>${b.description}</td>
            </tr>
          `;
        });

        html += "</table></div>";
        document.getElementById("data").innerHTML = html;
      });
  });
}

loadProfile();

