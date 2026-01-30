const API = "http://localhost:3000/api";

function loadDoctorAppointments() {
  document.getElementById("title").innerText = "All Appointments";

  fetch(API + "/doctor/appointments")
    .then(res => res.json())
    .then(data => {
      let html = `
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
      `;

      if (!data.length) {
        html += `<tr><td colspan="5">No appointments found</td></tr>`;
      }

      data.forEach(a => {
        html += `
          <tr>
            <td>${a.patient}</td>
            <td>${a.doctor}</td>
            <td>${a.appointment_date}</td>
            <td>${a.appointment_time}</td>
            <td>${a.status}</td>
          </tr>
        `;
      });

      html += `
            </tbody>
          </table>
        </div>
      `;

      document.getElementById("data").innerHTML = html;
    })
    .catch(err => {
      console.error(err);
      document.getElementById("data").innerHTML =
        "<p>Error loading appointments</p>";
    });
}
