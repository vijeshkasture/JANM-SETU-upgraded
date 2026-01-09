


// import { childData } from "../data/childData";
// import {
//   vaccinationsDone,
//   vaccinationsPending,
// } from "../data/vaccinationData";
// import { addAppointment } from "../data/appointmentData";
// import { useState } from "react";
// import ChildQRCode from "../components/ChildQRCode";

// export default function ParentDashboard() {
//   const [selectedVaccine, setSelectedVaccine] = useState(null);
//   const [scheduledDate, setScheduledDate] = useState("");
//   const [appointmentToken, setAppointmentToken] = useState(null);

//   const handleSchedule = () => {
//     const token = `APT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

//     addAppointment({
//       token,
//       childId: childData.childId,
//       childName: childData.name,
//       vaccine: selectedVaccine,
//       date: scheduledDate,
//       status: "Scheduled",
//     });

//     setAppointmentToken(token);
//     alert("Vaccination scheduled successfully");
//   };

//   return (
//     <div className="dashboard">
//       <h2>Parent Dashboard</h2>

//       {/* CHILD INFO */}
//       <div className="card">
//         <p><strong>Name:</strong> {childData.name}</p>
//         <p><strong>Age:</strong> {childData.age}</p>
//       </div>

//       {/* DONE */}
//       <h3>Vaccinations Done</h3>
//       {vaccinationsDone.map((v, i) => (
//         <p key={i}>✅ {v.name}</p>
//       ))}

//       {/* PENDING */}
//       <h3>Vaccinations Pending</h3>
//       {vaccinationsPending.map((group, i) => (
//         <div key={i} className="card">
//           <strong>{group.age}</strong>
//           {group.vaccines.map((v, j) => (
//             <div key={j} style={{ marginTop: "6px" }}>
//               <span>⏳ {v}</span>
//               <button
//                 style={{ marginLeft: "10px" }}
//                 onClick={() => setSelectedVaccine(v)}
//               >
//                 Schedule
//               </button>
//             </div>
//           ))}
//         </div>
//       ))}

//       {/* SCHEDULING FORM */}
//       {selectedVaccine && (
//         <div className="card">
//           <h3>Schedule {selectedVaccine}</h3>

//           <input
//             type="date"
//             onChange={(e) => setScheduledDate(e.target.value)}
//           />

//           <button
//             disabled={!scheduledDate}
//             onClick={handleSchedule}
//           >
//             Confirm Appointment
//           </button>
//         </div>
//       )}

//       {/* QR AFTER SCHEDULING */}
//       {appointmentToken && (
//         <div className="card">
//           <h3>Appointment QR</h3>
//           <p>Show this QR at vaccination center</p>
//           <ChildQRCode childId={appointmentToken} />
//         </div>
//       )}
//     </div>
//   );
// }
import ashaImg from "../assets/asha.jpeg";

import { childData } from "../data/childData";
import {
  vaccinationsDone,
  vaccinationsPending,
} from "../data/vaccinationData";
import { addAppointment } from "../data/appointmentData";
import { useState, useEffect } from "react";
import ChildQRCode from "../components/ChildQRCode";

export default function ParentDashboard() {
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [scheduledDate, setScheduledDate] = useState("");
  const [appointmentToken, setAppointmentToken] = useState(null);

  // Scroll to Schedule box when a vaccine is selected
  useEffect(() => {
    if (selectedVaccine) {
      const section = document.getElementById("schedule-section");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedVaccine]);

  // Scroll to QR box when appointment is confirmed
  useEffect(() => {
    if (appointmentToken) {
      const section = document.getElementById("qr-section");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  }, [appointmentToken]);

  const handleSchedule = () => {
    const token = `APT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    addAppointment({
      token,
      childId: childData.childId,
      childName: childData.name,
      vaccine: selectedVaccine,
      date: scheduledDate,
      status: "Scheduled",
    });

    setAppointmentToken(token);
    alert("Vaccination scheduled successfully");
  };

  const handleProfileClick = () => {
    // Scroll logic based on state
    if (appointmentToken) {
      const qr = document.getElementById("qr-section");
      if (qr) qr.scrollIntoView({ behavior: 'smooth' });
    } else if (selectedVaccine) {
      const dateInput = document.getElementById("schedule-section");
      if (dateInput) dateInput.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Fallback: Scroll to pending list to start action
      const pending = document.getElementById("pending-section");
      if (pending) pending.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>JANM SETU</h2>

        <div className="sidebar-profile">
          {/* Clickable Image */}
          <img
            src={ashaImg}
            alt="Healthcare Worker"
            onClick={handleProfileClick}
            title="Click to jump to active task"
          />
          <p className="profile-name">Parent Account</p>
        </div>

        <ul>
          <li className="active">Dashboard</li>
          <li>Vaccination History</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* MAIN */}
      <div className="main-area">
        {/* TOP BAR */}
        <div className="topbar">
          <h3>Parent Dashboard</h3>
          <div className="avatar"></div>
        </div>

        {/* CONTENT */}
        <div className="content">
          {/* CHILD INFO */}
          <div className="card child-summary-card">
            <h4>Child Details</h4>
            <div className="child-summary-content">
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{childData.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Age:</span>
                <span className="value">{childData.age}</span>
              </div>
              <div className="info-row">
                <span className="label">Blood Group:</span>
                <span className="value">O+</span>
              </div>
            </div>
          </div>

          <div className="grid-2">
            {/* DONE */}
            <div className="card section-done">
              <h4>Vaccinations Done</h4>
              <div className="list-container">
                {vaccinationsDone.map((v, i) => (
                  <div key={i} className="vaccine-row done-row">
                    <span className="vaccine-name">{v.name}</span>
                    <span className="badge done">Completed</span>
                  </div>
                ))}
              </div>
            </div>

            {/* PENDING */}
            <div className="card section-pending" id="pending-section">
              <h4>Vaccinations Pending</h4>
              <div className="list-container">
                {vaccinationsPending.map((group, i) => (
                  <div key={i} className="age-group-block">
                    <p className="age-group-label">{group.age}</p>
                    {group.vaccines.map((v, j) => (
                      <div key={j} className="vaccine-row pending-row">
                        <span className="vaccine-name">{v}</span>
                        <button
                          className="secondary small-btn"
                          onClick={() => setSelectedVaccine(v)}
                        >
                          Schedule
                        </button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SCHEDULING */}
          {selectedVaccine && (
            <div className="card schedule-box highlight-card" id="schedule-section">
              <h4>Schedule Appointment</h4>
              <p className="mb-4">Select a date for <strong>{selectedVaccine}</strong>:</p>
              <div className="input-group">
                <input
                  type="date"
                  className="date-input"
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
                <button
                  className="primary"
                  disabled={!scheduledDate}
                  onClick={handleSchedule}
                >
                  Confirm Appointment
                </button>
              </div>
            </div>
          )}

          {/* QR */}
          {appointmentToken && (
            <div className="card qr-card" id="qr-section">
              <h4>Appointment QR</h4>
              <p>Show this QR at the vaccination center.</p>
              <div className="qr-box">
                <ChildQRCode childId={appointmentToken} />
              </div>
              <p className="token-text">Token: {appointmentToken}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
