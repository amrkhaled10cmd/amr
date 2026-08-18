import {
  ShieldAlert,
  Clock,
  Activity,
  User,
  Terminal,
  AlertTriangle,
  CheckCircle,
  ArrowLeft
} from "lucide-react";

const incidentId =
  new URLSearchParams(window.location.search).get("id");

const incidentData = {
  "INC-00124": {
    title: "Possible Account Compromise",
    severity: "Critical",
    source: "192.168.1.50",
    type: "Authentication",
    status: "Investigating",
    description: "Multiple authentication anomalies detected"
  },

  "INC-00123": {
    title: "Suspicious PowerShell Activity",
    severity: "High",
    source: "WORKSTATION-04",
    type: "Endpoint",
    status: "Investigating",
    description: "Encoded PowerShell command detected"
  },

  "INC-00122": {
    title: "Multiple Failed Login Attempts",
    severity: "High",
    source: "10.0.0.25",
    type: "Brute Force",
    status: "Open",
    description: "Repeated login failures from single source"
  },

  "INC-00121": {
    title: "Unusual Network Traffic",
    severity: "Medium",
    source: "192.168.1.80",
    type: "Network",
    status: "Open",
    description: "Unexpected outbound traffic detected"
  },

  "INC-00120": {
    title: "Privilege Escalation Attempt",
    severity: "High",
    source: "SERVER-02",
    type: "Privilege",
    status: "Investigating",
    description: "User attempted unauthorized privilege change"
  }
};

const incident =
  incidentData[incidentId] || incidentData["INC-00124"];


function IncidentDetails() {

  return (
    <div className="page">

      <div className="topbar">

        <div className="page-title">

          <button
            className="back-button"
            onClick={() =>
              window.location.href = "/incidents"
            }
          >
            <ArrowLeft size={15} />
            Back to Incidents
          </button>

          <h1>{incident.title}</h1>

          <p>
            {incident.description}
          </p>

        </div>

        <div className="incident-detail-status critical-status">
          {incident.severity.toUpperCase()}
        </div>

      </div>


      <div className="detail-grid">

        <div className="detail-main">

          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>Incident Overview</h2>
                <p>
                  Security event information and current status.
                </p>
              </div>

              <ShieldAlert size={20} />

            </div>


            <div className="detail-info-grid">

              <div className="detail-info">
                <span>Incident ID</span>
                <strong>{incidentId || "INC-00124"}</strong>
              </div>

              <div className="detail-info">
                <span>Severity</span>
                <strong className="critical-text">
                  {incident.severity}
                </strong>
              </div>

              <div className="detail-info">
                <span>Status</span>
                <strong>{incident.status}</strong>
              </div>

              <div className="detail-info">
                <span>Detection Time</span>
                <strong>Recently detected</strong>
              </div>

              <div className="detail-info">
                <span>Source</span>
                <strong>{incident.source}</strong>
              </div>

              <div className="detail-info">
                <span>Attack Type</span>
                <strong>{incident.type}</strong>
              </div>

            </div>

          </div>


          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>Incident Timeline</h2>
                <p>
                  Sequence of detected security events.
                </p>
              </div>

              <Clock size={20} />

            </div>


            <div className="timeline">

              <div className="timeline-item">

                <div className="timeline-dot"></div>

                <div>
                  <strong>Security event detected</strong>

                  <p>
                    A suspicious activity was detected by AegisAI.
                  </p>

                  <small>
                    Recently
                  </small>
                </div>

              </div>


              <div className="timeline-item">

                <div className="timeline-dot"></div>

                <div>
                  <strong>
                    Threat analysis started
                  </strong>

                  <p>
                    The detection engine started analyzing the event.
                  </p>

                  <small>
                    Shortly after detection
                  </small>
                </div>

              </div>


              <div className="timeline-item">

                <div className="timeline-dot"></div>

                <div>
                  <strong>
                    Source identified
                  </strong>

                  <p>
                    Source: {incident.source}
                  </p>

                  <small>
                    Investigation
                  </small>
                </div>

              </div>

            </div>

          </div>


          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>Event Evidence</h2>

                <p>
                  Collected information related to this incident.
                </p>
              </div>

              <Terminal size={20} />

            </div>


            <div className="evidence-box">

              <div>
                <span>Source</span>
                <strong>{incident.source}</strong>
              </div>

              <div>
                <span>Attack Type</span>
                <strong>{incident.type}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{incident.status}</strong>
              </div>

              <div>
                <span>Severity</span>
                <strong>{incident.severity}</strong>
              </div>

            </div>

          </div>

        </div>


        <div className="detail-side">

          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>AI Investigation</h2>

                <p>
                  AegisAI analysis
                </p>
              </div>

              <Activity size={20} />

            </div>


            <div className="ai-result">

              <div className="ai-icon">
                <ShieldAlert size={18} />
              </div>

              <div>

                <strong>
                  High confidence threat
                </strong>

                <p>
                  AegisAI detected suspicious behavior
                  associated with this incident.
                </p>

              </div>

            </div>


            <div className="ai-confidence">

              <div>
                <span>
                  Threat Confidence
                </span>

                <strong>
                  94%
                </strong>
              </div>

              <div className="confidence-bar">
                <div></div>
              </div>

            </div>

          </div>


          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>MITRE ATT&CK</h2>

                <p>
                  Associated technique
                </p>
              </div>

              <AlertTriangle size={20} />

            </div>


            <div className="mitre-technique">

              <strong>
                T1078
              </strong>

              <span>
                Valid Accounts
              </span>

              <p>
                Adversaries may obtain and abuse
                valid accounts to gain access to systems.
              </p>

            </div>

          </div>


          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>Incident Assignment</h2>

                <p>
                  Current investigation owner.
                </p>
              </div>

              <User size={20} />

            </div>


            <div className="assignment">

              <div className="assignment-avatar">
                SOC
              </div>

              <div>

                <strong>
                  SOC Analyst
                </strong>

                <p>
                  Security Operations Center
                </p>

              </div>

            </div>

          </div>


          <div className="detail-card">

            <div className="detail-card-header">

              <div>
                <h2>Recommended Actions</h2>

                <p>
                  Suggested response actions.
                </p>
              </div>

              <CheckCircle size={20} />

            </div>


            <div className="actions-list">

              <div>
                <CheckCircle size={15} />
                <span>
                  Review security logs
                </span>
              </div>

              <div>
                <CheckCircle size={15} />
                <span>
                  Investigate source activity
                </span>
              </div>

              <div>
                <CheckCircle size={15} />
                <span>
                  Verify affected account
                </span>
              </div>

              <div>
                <CheckCircle size={15} />
                <span>
                  Monitor source
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default IncidentDetails;