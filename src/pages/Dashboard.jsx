import {
  Activity,
  ShieldAlert,
  Server,
  Wifi,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Search
} from "lucide-react";
import { useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const attackData = [
  { time: "00:00", attacks: 12 },
  { time: "04:00", attacks: 18 },
  { time: "08:00", attacks: 9 },
  { time: "12:00", attacks: 27 },
  { time: "16:00", attacks: 21 },
  { time: "20:00", attacks: 34 },
  { time: "24:00", attacks: 24 }
];

const incidents = [
  {
    title: "Possible Account Compromise",
    source: "192.168.1.50",
    severity: "Critical",
    time: "2 min ago"
  },
  {
    title: "Suspicious PowerShell Activity",
    source: "WORKSTATION-04",
    severity: "High",
    time: "8 min ago"
  },
  {
    title: "Multiple Failed Login Attempts",
    source: "10.0.0.25",
    severity: "High",
    time: "15 min ago"
  },
  {
    title: "Unusual Network Traffic",
    source: "192.168.1.80",
    severity: "Medium",
    time: "24 min ago"
  }
];

function Dashboard() {
const filteredDashboardIncidents = dashboardIncidents.filter((incident) => {
  const search = searchTerm.trim().toLowerCase();

  return (
    incident.name.toLowerCase().includes(search) ||
    incident.source.toLowerCase().includes(search) ||
    incident.risk.toLowerCase().includes(search) ||
    incident.status.toLowerCase().includes(search)
  );
});

  return (
    <div className="page">

      <div className="topbar">

        <div className="page-title">
          <h1>Security Overview</h1>

          <p>
            Monitor and investigate security incidents.
          </p>
        </div>

        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search incidents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="system-operational">
          <span className="status-dot"></span>
          System Operational
        </div>

      </div>


      <div className="dashboard-stats">

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon blue">
            <Activity size={20} />
          </div>

          <div>
            <span>Total Incidents</span>
            <strong>24</strong>
            <small>Last 24 hours</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon red">
            <ShieldAlert size={20} />
          </div>

          <div>
            <span>Critical Incidents</span>
            <strong>04</strong>
            <small>Requires attention</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon orange">
            <AlertTriangle size={20} />
          </div>

          <div>
            <span>High Risk</span>
            <strong>07</strong>
            <small>Under investigation</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon green">
            <Server size={20} />
          </div>

          <div>
            <span>System Status</span>
            <strong>Online</strong>
            <small>All systems operational</small>
          </div>

        </div>

      </div>


      <div className="dashboard-grid">

        <div className="dashboard-panel attack-panel">

          <div className="panel-header">

            <div>
              <h2>Attack Activity</h2>
              <p>Detected security events over the last 24 hours.</p>
            </div>

            <Activity size={18} />

          </div>


          <div className="chart-container">

            <ResponsiveContainer width="100%" height={260}>

              <AreaChart data={attackData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1a2533"
                />

                <XAxis
                  dataKey="time"
                  stroke="#59687b"
                  fontSize={9}
                />

                <YAxis
                  stroke="#59687b"
                  fontSize={9}
                />

                <Tooltip
                  contentStyle={{
                    background: "#0d121b",
                    border: "1px solid #1a2533",
                    borderRadius: "7px",
                    color: "#e2e8f0"
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="attacks"
                  stroke="#00d4ff"
                  fill="#00d4ff"
                  fillOpacity={0.08}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        <div className="dashboard-panel system-panel">

          <div className="panel-header">

            <div>
              <h2>System Health</h2>
              <p>Current infrastructure status.</p>
            </div>

            <Wifi size={18} />

          </div>


          <div className="health-list">

            <div className="health-item">

              <div className="health-info">
                <Server size={16} />
                <span>Security Engine</span>
              </div>

              <span className="health-online">
                Online
              </span>

            </div>


            <div className="health-item">

              <div className="health-info">
                <Activity size={16} />
                <span>Detection Engine</span>
              </div>

              <span className="health-online">
                Online
              </span>

            </div>


            <div className="health-item">

              <div className="health-info">
                <Wifi size={16} />
                <span>Network Monitor</span>
              </div>

              <span className="health-online">
                Online
              </span>

            </div>


            <div className="health-item">

              <div className="health-info">
                <CheckCircle size={16} />
                <span>AI Analysis</span>
              </div>

              <span className="health-online">
                Online
              </span>

            </div>

          </div>

        </div>

      </div>


      <div className="dashboard-panel incidents-panel">

        <div className="panel-header">

          <div>
            <h2>Recent Incidents</h2>
            <p>Latest security events requiring attention.</p>
          </div>

<button
  className="view-all-button"
  onClick={() => window.location.href = "/incidents"}
>
  View all
  <ChevronRight size={14} />
</button>

        </div>


        <div className="dashboard-incidents">

          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((incident, index) => (

              <div
                className="dashboard-incident"
                key={index}
              >

                <div className="incident-main">

                  <div className="incident-status-icon">
                    <ShieldAlert size={17} />
                  </div>

                  <div>

                    <h3>
                      {incident.title}
                    </h3>

                    <p>
                      {incident.source} • {incident.time}
                    </p>

                  </div>

                </div>


                <span
                  className={`dashboard-severity ${incident.severity.toLowerCase()}`}
                >
                  {incident.severity}
                </span>


                <ChevronRight
                  size={16}
                  className="incident-arrow"
                />

              </div>

            ))
          ) : (
            <div className="no-results">
              <p>No incidents found matching "{searchTerm}"</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;