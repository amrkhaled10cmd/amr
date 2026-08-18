import {
  Search,
  Filter,
  ShieldAlert,
  Globe,
  Bug,
  Activity,
  ChevronRight
} from "lucide-react";

import { useState } from "react";

const threats = [
  {
    name: "Credential Access Attempt",
    description: "Suspicious authentication behavior detected",
    source: "192.168.1.50",
    technique: "T1003",
    tactic: "Credential Access",
    severity: "Critical",
    score: 94,
    status: "Active",
    time: "2 min ago"
  },
  {
    name: "PowerShell Execution",
    description: "Encoded PowerShell command executed on endpoint",
    source: "WORKSTATION-04",
    technique: "T1059.001",
    tactic: "Execution",
    severity: "High",
    score: 86,
    status: "Investigating",
    time: "8 min ago"
  },
  {
    name: "Brute Force Attack",
    description: "Multiple failed authentication attempts",
    source: "10.0.0.25",
    technique: "T1110",
    tactic: "Credential Access",
    severity: "High",
    score: 81,
    status: "Active",
    time: "15 min ago"
  },
  {
    name: "Command and Control Traffic",
    description: "Unusual outbound network communication",
    source: "192.168.1.80",
    technique: "T1071.001",
    tactic: "Command & Control",
    severity: "Medium",
    score: 68,
    status: "Monitoring",
    time: "24 min ago"
  },
  {
    name: "Privilege Escalation",
    description: "Unauthorized privilege modification detected",
    source: "SERVER-02",
    technique: "T1548",
    tactic: "Privilege Escalation",
    severity: "High",
    score: 84,
    status: "Investigating",
    time: "31 min ago"
  }
];

function Threats() {

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
const [showFilters, setShowFilters] = useState(false);
const [statusFilter, setStatusFilter] = useState("All");
const [tacticFilter, setTacticFilter] = useState("All");
const filteredThreats = threats.filter((threat) => {

  const searchValue = search.toLowerCase().trim();

  const matchesSearch =
    threat.name.toLowerCase().includes(searchValue) ||
    threat.description.toLowerCase().includes(searchValue) ||
    threat.source.toLowerCase().includes(searchValue) ||
    threat.technique.toLowerCase().includes(searchValue) ||
    threat.tactic.toLowerCase().includes(searchValue);

  const matchesSeverity =
    severityFilter === "All" ||
    threat.severity === severityFilter;

  const matchesStatus =
    statusFilter === "All" ||
    threat.status === statusFilter;

  const matchesTactic =
    tacticFilter === "All" ||
    threat.tactic === tacticFilter;

  return (
    matchesSearch &&
    matchesSeverity &&
    matchesStatus &&
    matchesTactic
  );
});

  const activeThreats =
    threats.filter((threat) => threat.status === "Active").length;

  const criticalThreats =
    threats.filter((threat) => threat.severity === "Critical").length;

  const techniques =
    new Set(threats.map((threat) => threat.technique)).size;

  const sources =
    new Set(threats.map((threat) => threat.source)).size;


  return (
    <div className="page">

      <div className="topbar">

        <div className="page-title">

          <h1>Threat Intelligence</h1>

          <p>
            Analyze threats, attack techniques and malicious activity.
          </p>

        </div>


        <div className="top-actions">

          <div className="search-box">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search threats..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

      </div>


      <div className="threat-overview">

        <div className="threat-overview-card">

          <div className="threat-card-icon">
            <ShieldAlert size={18} />
          </div>

          <div>
            <span>Active Threats</span>
            <strong>{activeThreats}</strong>
            <small>Currently detected</small>
          </div>

        </div>


        <div className="threat-overview-card critical-threat">

          <div className="threat-card-icon">
            <Bug size={18} />
          </div>

          <div>
            <span>Critical Threats</span>
            <strong>
              {criticalThreats}
            </strong>
            <small>Immediate attention</small>
          </div>

        </div>


        <div className="threat-overview-card">

          <div className="threat-card-icon">
            <Activity size={18} />
          </div>

          <div>
            <span>Techniques Detected</span>
            <strong>
              {techniques}
            </strong>
            <small>MITRE ATT&CK</small>
          </div>

        </div>


        <div className="threat-overview-card">

          <div className="threat-card-icon">
            <Globe size={18} />
          </div>

          <div>
            <span>Malicious Sources</span>
            <strong>
              {sources}
            </strong>
            <small>Unique sources</small>
          </div>

        </div>

      </div>


      <div className="threat-controls">

        <div className="control-left">

          {["All", "Critical", "High", "Medium"].map(
            (filter) => (

              <button
                key={filter}
                className={`filter-button ${
                  severityFilter === filter
                    ? "active-filter"
                    : ""
                }`}
                onClick={() =>
                  setSeverityFilter(filter)
                }
              >
                {filter}
              </button>

            )
          )}

        </div>
{showFilters && (
  <div className="threat-filter-panel">

    <div className="threat-filter-group">

      <label>Status</label>

      <select
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
      >
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Investigating">
          Investigating
        </option>
        <option value="Monitoring">
          Monitoring
        </option>
      </select>

    </div>


    <div className="threat-filter-group">

      <label>Tactic</label>

      <select
        value={tacticFilter}
        onChange={(e) =>
          setTacticFilter(e.target.value)
        }
      >
        <option value="All">All Tactics</option>
        <option value="Credential Access">
          Credential Access
        </option>
        <option value="Execution">
          Execution
        </option>
        <option value="Command & Control">
          Command & Control
        </option>
        <option value="Privilege Escalation">
          Privilege Escalation
        </option>
      </select>

    </div>


    <button
      className="clear-filters"
      onClick={() => {
        setSeverityFilter("All");
        setStatusFilter("All");
        setTacticFilter("All");
        setSearch("");
      }}
    >
      Clear Filters
    </button>

  </div>
)}

<button
  className={`filter-button ${
    showFilters ? "active-filter" : ""
  }`}
  onClick={() => setShowFilters(!showFilters)}
>
  <Filter size={14} />

  Filters
</button>

      </div>


      <div className="threat-list">

        {filteredThreats.length === 0 ? (

          <div className="empty-state">

            <ShieldAlert size={25} />

            <h3>No threats found</h3>

            <p>
              Try another search or severity filter.
            </p>

          </div>

        ) : (

          filteredThreats.map((threat, index) => (

            <div
              className="threat-card"
              key={index}
            >

              <div
                className={`threat-level ${threat.severity.toLowerCase()}`}
              ></div>


              <div className="threat-icon">

                {threat.tactic === "Credential Access" && (
                  <ShieldAlert size={20} />
                )}

                {threat.tactic === "Execution" && (
                  <Bug size={20} />
                )}

                {threat.tactic === "Command & Control" && (
                  <Globe size={20} />
                )}

                {threat.tactic === "Privilege Escalation" && (
                  <Activity size={20} />
                )}

              </div>


              <div className="threat-content">

                <div className="threat-title">

                  <div>

                    <h3>
                      {threat.name}
                    </h3>

                    <p>
                      {threat.description}
                    </p>

                  </div>


                  <div className="threat-score-small">

                    <strong>
                      {threat.score}
                    </strong>

                    <span>
                      Risk
                    </span>

                  </div>


                  <span
                    className={`severity-badge ${threat.severity.toLowerCase()}`}
                  >
                    {threat.severity}
                  </span>

                </div>


                <div className="threat-meta">

                  <span>
                    Source:
                    <strong>
                      {threat.source}
                    </strong>
                  </span>

<span className="mitre-info">
  <span className="meta-label">MITRE ATT&CK</span>
  <strong>{threat.technique}</strong>
</span>

<span className="mitre-info">
  <span className="meta-label">TACTIC</span>
  <strong>{threat.tactic}</strong>
</span>

                  <span>
                    Status:
                    <strong className="threat-status">
                      {threat.status}
                    </strong>
                  </span>

                  <span>
                    {threat.time}
                  </span>

                  <ChevronRight size={16} />

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Threats;