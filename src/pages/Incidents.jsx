import { useState } from "react";
import {
  Search,
  ShieldAlert,
  Activity,
  ChevronRight
} from "lucide-react";

const incidents = [
  {
    id: "INC-00124",
    title: "Possible Account Compromise",
    description: "Multiple authentication anomalies detected",
    source: "192.168.1.50",
    type: "Authentication",
    severity: "Critical",
    status: "Investigating",
    time: "2 min ago"
  },
  {
    id: "INC-00123",
    title: "Suspicious PowerShell Activity",
    description: "Encoded PowerShell command detected",
    source: "WORKSTATION-04",
    type: "Endpoint",
    severity: "High",
    status: "Investigating",
    time: "8 min ago"
  },
  {
    id: "INC-00122",
    title: "Multiple Failed Login Attempts",
    description: "Repeated login failures from single source",
    source: "10.0.0.25",
    type: "Brute Force",
    severity: "High",
    status: "Open",
    time: "15 min ago"
  },
  {
    id: "INC-00121",
    title: "Unusual Network Traffic",
    description: "Unexpected outbound traffic detected",
    source: "192.168.1.80",
    type: "Network",
    severity: "Medium",
    status: "Open",
    time: "24 min ago"
  },
  {
    id: "INC-00120",
    title: "Privilege Escalation Attempt",
    description: "User attempted unauthorized privilege change",
    source: "SERVER-02",
    type: "Privilege",
    severity: "High",
    status: "Investigating",
    time: "31 min ago"
  }
];

function Incidents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  const filteredIncidents = incidents.filter((incident) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      incident.id.toLowerCase().includes(search) ||
      incident.title.toLowerCase().includes(search) ||
      incident.description.toLowerCase().includes(search) ||
      incident.source.toLowerCase().includes(search) ||
      incident.type.toLowerCase().includes(search) ||
      incident.severity.toLowerCase().includes(search) ||
      incident.status.toLowerCase().includes(search);

    const matchesSeverity =
      severityFilter === "All" ||
      incident.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  const getSeverityClass = (severity) => {
    if (severity === "Critical") {
      return "badge badge-critical";
    }

    if (severity === "High") {
      return "badge badge-high";
    }

    return "badge badge-medium";
  };

  const getIconClass = (severity) => {
    if (severity === "Critical") {
      return "incident-icon red";
    }

    return "incident-icon orange";
  };

  const openIncident = (incidentId) => {
    window.location.href = `/incident-details?id=${incidentId}`;
  };

  return (
    <div className="page">

      <div className="topbar">

        <div className="page-title">

          <h1>
            Security Incidents
          </h1>

          <p>
            Investigate and manage detected security incidents.
          </p>

        </div>

        <div className="search-box">

          <Search size={17} />

          <input
            type="text"
            placeholder="Search incidents..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

        </div>

      </div>


      <div className="section">

        <div className="section-header">

          <div>

            <h2>
              Incidents
            </h2>

            <p>
              {filteredIncidents.length} incidents found
            </p>

          </div>

        </div>


        <div className="incident-filters">

          <button
            type="button"
            className={`filter-button ${
              severityFilter === "All"
                ? "active-filter"
                : ""
            }`}
            onClick={() =>
              setSeverityFilter("All")
            }
          >
            All
          </button>


          <button
            type="button"
            className={`filter-button ${
              severityFilter === "Critical"
                ? "active-filter"
                : ""
            }`}
            onClick={() =>
              setSeverityFilter("Critical")
            }
          >
            Critical
          </button>


          <button
            type="button"
            className={`filter-button ${
              severityFilter === "High"
                ? "active-filter"
                : ""
            }`}
            onClick={() =>
              setSeverityFilter("High")
            }
          >
            High
          </button>


          <button
            type="button"
            className={`filter-button ${
              severityFilter === "Medium"
                ? "active-filter"
                : ""
            }`}
            onClick={() =>
              setSeverityFilter("Medium")
            }
          >
            Medium
          </button>

        </div>


        <div className="incident-table">

          <div className="table-head">

            <span>
              Incident
            </span>

            <span>
              Source
            </span>

            <span>
              Risk
            </span>

            <span>
              Status
            </span>

            <span>
              Time
            </span>

          </div>


          {filteredIncidents.length > 0 ? (

            filteredIncidents.map((incident) => (

              <div
                className="table-row incident-clickable"
                key={incident.id}
                onClick={() =>
                  openIncident(incident.id)
                }
              >

                <div className="incident-name">

                  <div
                    className={getIconClass(
                      incident.severity
                    )}
                  >

                    {incident.severity === "Critical" ? (
                      <ShieldAlert size={16} />
                    ) : (
                      <Activity size={16} />
                    )}

                  </div>


                  <div>

                    <strong>
                      {incident.title}
                    </strong>

                    <small>
                      {incident.description}
                    </small>

                  </div>

                </div>


                <span>
                  {incident.source}
                </span>


                <span
                  className={getSeverityClass(
                    incident.severity
                  )}
                >
                  {incident.severity}
                </span>


                <span
                  className={
                    incident.status === "Investigating"
                      ? "status-investigating"
                      : "status-open"
                  }
                >
                  {incident.status}
                </span>


                <div className="incident-time">

                  <span>
                    {incident.time}
                  </span>

                  <ChevronRight
                    size={15}
                    className="incident-arrow"
                  />

                </div>

              </div>

            ))

          ) : (

            <div className="no-results">

              <Search size={20} />

              <strong>
                No incidents found
              </strong>

              <p>
                Try changing your search or severity filter.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Incidents;

