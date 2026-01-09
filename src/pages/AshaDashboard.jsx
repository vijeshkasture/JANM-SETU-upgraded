

// import { appointments } from "../data/appointmentData";
// import { useNavigate } from "react-router-dom";

// export default function AshaDashboard() {
//   const navigate = useNavigate();

//   return (
//     <div className="dashboard">
//       <h2>ASHA Dashboard</h2>

//       {appointments.length === 0 && <p>No appointments</p>}

//       {appointments.map((a, i) => (
//         <div className="card" key={i}>
//           <p>{a.childName}</p>
//           <p>{a.vaccine}</p>
//           <p>{a.date}</p>
//           <button onClick={() => navigate("/asha/scan")}>
//             Scan QR
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

import { appointments } from "../data/appointmentData";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import ashaImg from "../assets/asha.jpeg";

export default function AshaDashboard() {
  const navigate = useNavigate();
  // Local state to manage status updates visually
  const [apptList, setApptList] = useState(
    appointments.map(a => ({
      ...a,
      status: "Scheduled",
      scanned: false // New state to track if QR is scanned
    }))
  );

  const [isScanning, setIsScanning] = useState(false);
  const [activeScanIndex, setActiveScanIndex] = useState(null);

  const handleScan = (index) => {
    // Open scanning modal
    setActiveScanIndex(index);
    setIsScanning(true);
  };

  // Mock scanning effect
  useEffect(() => {
    let timer;
    if (isScanning && activeScanIndex !== null) {
      timer = setTimeout(() => {
        // After 3 seconds, mark as scanned and close modal
        const newList = [...apptList];
        if (newList[activeScanIndex]) {
          newList[activeScanIndex].scanned = true;
        }
        setApptList(newList);
        setIsScanning(false);
        setActiveScanIndex(null);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isScanning, activeScanIndex, apptList]);


  const toggleStatus = (index) => {
    const newList = [...apptList];
    if (newList[index].status === "Scheduled") {
      newList[index].status = "Completed";
    } else {
      newList[index].status = "Scheduled";
      newList[index].scanned = false; // Reset scan on undo
    }
    setApptList(newList);
  };

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>JANM SETU</h2>

        <div className="sidebar-profile">
          <img src={ashaImg} alt="Health Worker" />
          <p className="profile-name">ASHA Worker</p>
        </div>

        <ul>
          <li className="active">Appointments</li>
          <li>Scan QR</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* MAIN */}
      <div className="main-area">
        {/* TOP BAR */}
        <div className="topbar">
          <h3>ASHA Dashboard</h3>
          <div className="avatar"></div>
        </div>

        {/* CONTENT */}
        <div className="content">
          <div className="card">
            <h4>Daily Appointments</h4>

            {apptList.length === 0 && (
              <p className="empty-msg">No appointments scheduled for today.</p>
            )}

            <div className="appointment-list">
              {apptList.map((a, i) => (
                <div key={i} className={`appointment-row ${a.status.toLowerCase()}-row`}>
                  <div className="appointment-main">
                    <p className="child-name">{a.childName}</p>
                    <div className="appt-details">
                      <span className="detail-item">💉 {a.vaccine}</span>
                      <span className="detail-item">📅 {a.date}</span>
                    </div>
                  </div>

                  <div className="appointment-actions">
                    <span className={`badge ${a.status.toLowerCase()}`}>
                      {a.status}
                    </span>

                    {/* Logic:
                        1. If Completed -> Show Undo
                        2. If Scheduled AND Scanned -> Show Mark Done
                        3. If Scheduled AND Not Scanned -> Show Scan QR
                    */}

                    {a.status === "Completed" ? (
                      <button
                        className="secondary action-btn"
                        onClick={() => toggleStatus(i)}
                      >
                        Undo
                      </button>
                    ) : a.scanned ? (
                      <button
                        className="primary action-btn"
                        onClick={() => toggleStatus(i)}
                      >
                        Mark Done
                      </button>
                    ) : (
                      <button
                        className="primary action-btn"
                        onClick={() => handleScan(i)}
                        style={{ backgroundColor: '#0ea5e9' }} /* Slightly different blue for Scan */
                      >
                        Scan QR
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SCANNER MODAL */}
      {isScanning && (
        <div className="scanner-overlay">
          <div className="scanner-modal">
            <div className="scanner-window">
              <div className="scan-line"></div>
            </div>
            <p>Scanning QR Code...</p>
            <button onClick={() => setIsScanning(false)} className="secondary action-btn" style={{ marginTop: '12px' }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
