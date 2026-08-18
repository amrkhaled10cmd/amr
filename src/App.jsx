import {
  LayoutDashboard,
  ShieldAlert,
  FileText,
  Settings,
  Activity,
  Bell,
  Search,
  Server,
  Wifi,
  ChevronRight
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { NavLink, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Incidents from "./pages/Incidents";
import Threats from "./pages/Threats";
import Reports from "./pages/Reports";
import SettingsPage from "./pages/Settings";
import IncidentDetails from "./pages/IncidentDetails";
import "./App.css";

const attackData = [
  { time: "00:00", attacks: 12 },
  { time: "04:00", attacks: 18 },
  { time: "08:00", attacks: 9 },
  { time: "12:00", attacks: 27 },
  { time: "16:00", attacks: 21 },
  { time: "20:00", attacks: 34 },
  { time: "23:00", attacks: 19 }
];

function DashboardHome() { 
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  console.log("Dashboard Search:", searchTerm);
 const dashboardIncidents = [
  {
    name: "Possible Account Compromise",
    source: "192.168.1.50",
    risk: "Critical",
    status: "Investigating",
    time: "2 min ago"
  },
  {
    name: "Suspicious PowerShell Activity",
    source: "WORKSTATION-04",
    risk: "High",
    status: "Investigating",
    time: "8 min ago"
  },
  {
    name: "Multiple Failed Logins",
    source: "10.0.0.25",
    risk: "High",
    status: "Investigating",
    time: "15 min ago"
  }
];

const filteredDashboardIncidents = dashboardIncidents.filter((incident) => {
  const search = searchTerm.trim().toLowerCase();

  return (
    incident.name.toLowerCase().includes(search) ||
    incident.source.toLowerCase().includes(search) ||
    incident.risk.toLowerCase().includes(search) ||
    incident.status.toLowerCase().includes(search)
  );
});
const [notifications, setNotifications] = useState([
  {
    id: 1,
    title: "Critical Security Alert",
    message: "Possible Account Compromise detected",
    time: "2 min ago",
    read: false
  },
  {
    id: 2,
    title: "Suspicious Activity",
    message: "PowerShell activity detected",
    time: "8 min ago",
    read: false
  },
  {
    id: 3,
    title: "Brute Force Detection",
    message: "Multiple failed login attempts",
    time: "15 min ago",
    read: false
  }
]);
  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        read: true
      }))
    );
  };
  return (
    <>
      <div className="topbar">

        <div className="page-title">
          <h1>Security Overview</h1>
          <p>
            Monitor and investigate security activity across your environment.
          </p>
        </div>

        <div className="top-actions">

<div className="search-box">

  <Search size={17} />

  <input
    type="text"
    placeholder="Search incidents..."
    value={searchTerm}
    onChange={(e) => {
      const value = e.target.value;
      console.log("Typed:", value);
      setSearchTerm(value);
    }}
  />

</div>

<div className="notification-wrapper">

  <button
    className="icon-button"
    onClick={() =>
      setShowNotifications(!showNotifications)
    }
  >
    <Bell size={18} />

<span
  className="notification-dot"
  style={{
    display: notifications.some(
      (notification) => !notification.read
    )
      ? "block"
      : "none"
  }}
></span>  </button>


  {showNotifications && (

    <div className="notification-panel">

<div className="notification-header">

  <div>
    <strong>Notifications</strong>

    <span>
      {notifications.filter(
        (notification) => !notification.read
      ).length}{" "}
      new alerts
    </span>
  </div>

  <button
    className="mark-read-button"
    onClick={markAllAsRead}
  >
    Mark all as read
  </button>

</div>


      <div className="notification-item">

        <div className="notification-icon critical">
          <ShieldAlert size={16} />
        </div>

        <div>
          <strong>Critical Incident</strong>

          <p>
            Possible Account Compromise detected.
          </p>

          <small>
            2 minutes ago
          </small>
        </div>

      </div>


      <div className="notification-item">

        <div className="notification-icon high">
          <Activity size={16} />
        </div>

        <div>
          <strong>High Risk Activity</strong>

          <p>
            Suspicious PowerShell activity detected.
          </p>

          <small>
            8 minutes ago
          </small>
        </div>

      </div>


      <div className="notification-item">

        <div className="notification-icon high">
          <ShieldAlert size={16} />
        </div>

        <div>
          <strong>Multiple Failed Logins</strong>

          <p>
            Repeated authentication failures detected.
          </p>

          <small>
            15 minutes ago
          </small>
        </div>

      </div>


      <NavLink
        to="/incidents"
        className="notification-view-all"
        onClick={() =>
          setShowNotifications(false)
        }
      >
        View all incidents
        <ChevronRight size={14} />
      </NavLink>

    </div>

  )}

</div>

          <div className="profile">
            <div className="avatar">A</div>

            <div>
              <strong>Security Analyst</strong>
              <small>Administrator</small>
            </div>
          </div>

        </div>

      </div>

      <div className="system-status">

        <div className="status-left">

          <div className="status-indicator"></div>

          <div>
            <strong>All systems operational</strong>
            <span>Last updated just now</span>
          </div>

        </div>

        <div className="status-items">

          <div>
            <Server size={16} />
            <span>SIEM</span>
            <b>Online</b>
          </div>

          <div>
            <Wifi size={16} />
            <span>Network</span>
            <b>Secure</b>
          </div>

        </div>

      </div>

      <div className="cards">

        <div className="card">

          <div className="card-top">
            <span>Total Incidents</span>

            <div className="card-icon blue">
              <ShieldAlert size={18} />
            </div>
          </div>

          <div className="card-value">
            24
          </div>

          <div className="card-info positive">
            ↑ 12% <span>from yesterday</span>
          </div>

        </div>

        <div className="card">

          <div className="card-top">
            <span>Critical Incidents</span>

            <div className="card-icon red">
              <ShieldAlert size={18} />
            </div>
          </div>

          <div className="card-value critical">
            04
          </div>

          <div className="card-info">
            Requires immediate attention
          </div>

        </div>

        <div className="card">

          <div className="card-top">
            <span>High Risk</span>

            <div className="card-icon orange">
              <Activity size={18} />
            </div>
          </div>

          <div className="card-value high">
            07
          </div>

          <div className="card-info">
            Currently under investigation
          </div>

        </div>

        <div className="card">

          <div className="card-top">
            <span>Protected Assets</span>

            <div className="card-icon green">
              <Server size={18} />
            </div>
          </div>

          <div className="card-value safe">
            128
          </div>

          <div className="card-info positive">
            ↑ 4 new assets
          </div>

        </div>

      </div>

      <div className="dashboard-grid">

        <div className="section chart-section">

          <div className="section-header">

            <div>
              <h2>Attack Activity</h2>
              <p>Security events detected over the last 24 hours</p>
            </div>

            <button className="time-filter">
              Last 24 hours
            </button>

          </div>

          <div className="chart">

            <ResponsiveContainer width="100%" height={280}>

              <AreaChart data={attackData}>

                <defs>

                  <linearGradient
                    id="attackGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="0%"
                      stopColor="#00d4ff"
                      stopOpacity={0.35}
                    />

                    <stop
                      offset="100%"
                      stopColor="#00d4ff"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  stroke="#1d2633"
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="time"
                  stroke="#64748b"
                  fontSize={12}
                />

                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                />

<Tooltip
  contentStyle={{
    background: "#0a111a",
    border: "1px solid #1b3a4d",
    borderRadius: "8px",
    color: "#94a3b8",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.35)"
  }}
  labelStyle={{
    color: "#64748b",
    marginBottom: "4px"
  }}
  itemStyle={{
    color: "#00b8e6",
    fontWeight: 600
  }}
/>
                <Area
                  type="monotone"
                  dataKey="attacks"
                  stroke="#00d4ff"
                  strokeWidth={2}
                  fill="url(#attackGradient)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="section threat-section">

          <div className="section-header">

            <div>
              <h2>Threat Level</h2>
              <p>Current environment risk</p>
            </div>

          </div>

          <div className="threat-score">

            <div className="score-circle">
              <strong>72</strong>
              <span>/100</span>
            </div>

            <div>
              <strong>Elevated Risk</strong>
              <p>
                Several suspicious activities detected.
              </p>
            </div>

          </div>

          <div className="risk-bars">

            <div className="risk-row">
              <span>Critical</span>

              <div>
                <i className="risk-critical"></i>
              </div>

              <b>4</b>
            </div>

            <div className="risk-row">
              <span>High</span>

              <div>
                <i className="risk-high"></i>
              </div>

              <b>7</b>
            </div>

            <div className="risk-row">
              <span>Medium</span>

              <div>
                <i className="risk-medium"></i>
              </div>

              <b>13</b>
            </div>

          </div>

        </div>

      </div>

      <div className="section">

        <div className="section-header">

          <div>
            <h2>Recent Incidents</h2>
            <p>
              Latest security incidents detected by AegisAI
            </p>
          </div>

          <NavLink
            to="/incidents"
            className="view-all"
          >
            View all
            <ChevronRight size={14} />
          </NavLink>

        </div>

        <div className="incident-table">

          <div className="table-head">
            <span>Incident</span>
            <span>Source</span>
            <span>Risk</span>
            <span>Status</span>
            <span>Time</span>
          </div>
{filteredDashboardIncidents.length > 0 ? (

  filteredDashboardIncidents.map((incident, index) => (

    <div className="table-row" key={index}>

      <div className="incident-name">

        <div
          className={
            incident.risk === "Critical"
              ? "incident-icon red"
              : "incident-icon orange"
          }
        >

          {incident.risk === "Critical" ? (
            <ShieldAlert size={16} />
          ) : (
            <Activity size={16} />
          )}

        </div>

        <div>

          <strong>
            {incident.name}
          </strong>

          <small>
            {incident.name === "Possible Account Compromise"
              ? "Authentication anomaly"
              : incident.name === "Suspicious PowerShell Activity"
              ? "Endpoint behavior"
              : "Brute force activity"}
          </small>

        </div>

      </div>

      <span>
        {incident.source}
      </span>

      <span
        className={
          incident.risk === "Critical"
            ? "badge badge-critical"
            : "badge badge-high"
        }
      >
        {incident.risk}
      </span>

      <span className="status-investigating">
        {incident.status}
      </span>

      <span>
        {incident.time}
      </span>

    </div>

  ))

) : (

  <div className="search-no-results">

    <Search size={20} />

    <strong>
      No incidents found
    </strong>

    <span>
      Try searching by incident name, source, risk, or status.
    </span>

  </div>

)}

</div>

</div>
</>
);

}

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
<div className="app dark-mode">
      <aside className="sidebar">

        <div className="logo">
          Aegis<span>AI</span>
        </div>

        <div className="nav-title">
          Security
        </div>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/incidents"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <ShieldAlert size={18} />
          <span>Incidents</span>
        </NavLink>

        <NavLink
          to="/threats"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <Activity size={18} />
          <span>Threats</span>
        </NavLink>

        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <FileText size={18} />
          <span>Reports</span>
        </NavLink>

        <div className="nav-title system-title">
          System
        </div>

        <NavLink
  to="/settings"
  className={({ isActive }) =>
    `nav-item ${isActive ? "active" : ""}`
  }
>
  <Settings size={18} />
  <span>Settings</span>
</NavLink>

      </aside>

      <main className="main">
<Routes>

  <Route 
    path="/" 
    element={<DashboardHome />} 
  />

  <Route 
    path="/incidents" 
    element={<Incidents />} 
  />

  <Route 
    path="/threats" 
    element={<Threats />} 
  />

  <Route 
    path="/reports" 
    element={<Reports />} 
  />

 <Route 
    path="/settings" 
    element={<SettingsPage />} 
  />
  <Route 
  path="/incident-details" 
  element={<IncidentDetails />} 
/>

</Routes>

      </main>

    </div>
  );
}

export default App;