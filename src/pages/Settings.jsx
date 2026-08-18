import { useState } from "react";
import {
  Settings as SettingsIcon,
  Shield,
  Bell,
  User,
  Database,
  Lock,
  Save,
  CheckCircle
} from "lucide-react";

function Settings() {
  const [activeTab, setActiveTab] = useState("General");

  const [dataSources, setDataSources] = useState([
    {
      id: 1,
      name: "SIEM",
      description: "Security information and event management system.",
      status: "Online",
      events: 1248,
      lastConnected: "Just now"
    },
    {
      id: 2,
      name: "Network Monitoring",
      description: "Network security events and traffic monitoring.",
      status: "Connected",
      events: 864,
      lastConnected: "2 min ago"
    },
    {
      id: 3,
      name: "Endpoint Monitoring",
      description: "Endpoint security events and system activity.",
      status: "Connected",
      events: 532,
      lastConnected: "5 min ago"
    }
  ]);

  const [selectedSource, setSelectedSource] = useState(null);

  const [platformName, setPlatformName] = useState("AegisAI");
  const [environment, setEnvironment] = useState("Production");
  const [monitoringInterval, setMonitoringInterval] =
    useState("30 seconds");

  const [realTimeDetection, setRealTimeDetection] = useState(true);
  const [automaticIncidents, setAutomaticIncidents] = useState(true);
  const [aiInvestigation, setAiInvestigation] = useState(true);

  const [saved, setSaved] = useState(false);

  const saveSettings = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const toggleDataSource = (id) => {
    setDataSources((currentSources) =>
      currentSources.map((source) =>
        source.id === id
          ? {
              ...source,
              status:
                source.status === "Offline"
                  ? "Connected"
                  : "Offline",
              lastConnected:
                source.status === "Offline"
                  ? "Just now"
                  : source.lastConnected
            }
          : source
      )
    );

    setSelectedSource((currentSource) => {
      if (!currentSource || currentSource.id !== id) {
        return currentSource;
      }

      const updatedSource = dataSources.find(
        (source) => source.id === id
      );

      if (!updatedSource) {
        return currentSource;
      }

      return {
        ...updatedSource,
        status:
          updatedSource.status === "Offline"
            ? "Connected"
            : "Offline"
      };
    });
  };

  return (
    <div className="page">

      <div className="topbar">

        <div className="page-title">

          <h1>
            System Settings
          </h1>

          <p>
            Configure AegisAI security monitoring and system preferences.
          </p>

        </div>

        <button
          className="save-settings"
          onClick={saveSettings}
        >

          <Save size={15} />

          Save Changes

        </button>

      </div>

      {saved && (

        <div className="settings-saved">

          <CheckCircle size={16} />

          Settings saved successfully.

        </div>

      )}

      <div className="settings-layout">

        {/* SETTINGS MENU */}

        <div className="settings-menu">

          <div className="settings-menu-title">
            Configuration
          </div>

          <div
            className={`settings-menu-item ${
              activeTab === "General" ? "active" : ""
            }`}
            onClick={() => setActiveTab("General")}
          >

            <SettingsIcon size={16} />

            General

          </div>

          <div
            className={`settings-menu-item ${
              activeTab === "Security" ? "active" : ""
            }`}
            onClick={() => setActiveTab("Security")}
          >

            <Shield size={16} />

            Security

          </div>

          <div
            className={`settings-menu-item ${
              activeTab === "Notifications" ? "active" : ""
            }`}
            onClick={() => setActiveTab("Notifications")}
          >

            <Bell size={16} />

            Notifications

          </div>

          <div
            className={`settings-menu-item ${
              activeTab === "Account" ? "active" : ""
            }`}
            onClick={() => setActiveTab("Account")}
          >

            <User size={16} />

            Account

          </div>

          <div
            className={`settings-menu-item ${
              activeTab === "Data Sources" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("Data Sources");
              setSelectedSource(null);
            }}
          >

            <Database size={16} />

            Data Sources

          </div>

        </div>

        {/* SETTINGS CONTENT */}

        <div className="settings-content">

          {/* GENERAL */}

          {activeTab === "General" && (

            <div className="settings-section">

              <div className="settings-section-header">

                <div>

                  <h2>
                    General Settings
                  </h2>

                  <p>
                    Basic configuration for your AegisAI platform.
                  </p>

                </div>

              </div>

              <div className="settings-form">

                <div className="form-group">

                  <label>
                    Platform Name
                  </label>

                  <input
                    type="text"
                    value={platformName}
                    onChange={(e) =>
                      setPlatformName(e.target.value)
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    Environment
                  </label>

                  <select
                    value={environment}
                    onChange={(e) =>
                      setEnvironment(e.target.value)
                    }
                  >

                    <option>
                      Production
                    </option>

                    <option>
                      Staging
                    </option>

                    <option>
                      Development
                    </option>

                  </select>

                </div>

                <div className="form-group">

                  <label>
                    Monitoring Interval
                  </label>

                  <select
                    value={monitoringInterval}
                    onChange={(e) =>
                      setMonitoringInterval(e.target.value)
                    }
                  >

                    <option>
                      10 seconds
                    </option>

                    <option>
                      30 seconds
                    </option>

                    <option>
                      60 seconds
                    </option>

                    <option>
                      5 minutes
                    </option>

                  </select>

                </div>

              </div>

            </div>

          )}

          {/* SECURITY */}

          {activeTab === "Security" && (

            <>

              <div className="settings-section">

                <div className="settings-section-header">

                  <div>

                    <h2>
                      Security Configuration
                    </h2>

                    <p>
                      Configure security monitoring behavior.
                    </p>

                  </div>

                  <Shield size={20} />

                </div>

                <div className="settings-options">

                  <div className="setting-option">

                    <div>

                      <strong>
                        Real-time Threat Detection
                      </strong>

                      <p>
                        Automatically analyze incoming security events.
                      </p>

                    </div>

                    <label className="switch">

                      <input
                        type="checkbox"
                        checked={realTimeDetection}
                        onChange={(e) =>
                          setRealTimeDetection(e.target.checked)
                        }
                      />

                      <span></span>

                    </label>

                  </div>

                  <div className="setting-option">

                    <div>

                      <strong>
                        Automatic Incident Creation
                      </strong>

                      <p>
                        Create incidents when suspicious activity is detected.
                      </p>

                    </div>

                    <label className="switch">

                      <input
                        type="checkbox"
                        checked={automaticIncidents}
                        onChange={(e) =>
                          setAutomaticIncidents(e.target.checked)
                        }
                      />

                      <span></span>

                    </label>

                  </div>

                  <div className="setting-option">

                    <div>

                      <strong>
                        AI Investigation
                      </strong>

                      <p>
                        Allow AegisAI to analyze and prioritize incidents.
                      </p>

                    </div>

                    <label className="switch">

                      <input
                        type="checkbox"
                        checked={aiInvestigation}
                        onChange={(e) =>
                          setAiInvestigation(e.target.checked)
                        }
                      />

                      <span></span>

                    </label>

                  </div>

                </div>

              </div>

              <div className="settings-section">

                <div className="settings-section-header">

                  <div>

                    <h2>
                      Authentication
                    </h2>

                    <p>
                      Manage administrator authentication settings.
                    </p>

                  </div>

                  <Lock size={20} />

                </div>

                <div className="security-status">

                  <div className="security-status-icon">

                    <Lock size={18} />

                  </div>

                  <div>

                    <strong>
                      Authentication Protected
                    </strong>

                    <p>
                      Multi-factor authentication is enabled.
                    </p>

                  </div>

                  <span>
                    Enabled
                  </span>

                </div>

              </div>

            </>

          )}

          {/* NOTIFICATIONS */}

          {activeTab === "Notifications" && (

            <div className="settings-section">

              <div className="settings-section-header">

                <div>

                  <h2>
                    Notification Settings
                  </h2>

                  <p>
                    Configure security alert notifications.
                  </p>

                </div>

                <Bell size={20} />

              </div>

              <div className="settings-options">

                <div className="setting-option">

                  <div>

                    <strong>
                      Critical Alerts
                    </strong>

                    <p>
                      Receive notifications for critical security incidents.
                    </p>

                  </div>

                  <label className="switch">

                    <input
                      type="checkbox"
                      defaultChecked
                    />

                    <span></span>

                  </label>

                </div>

                <div className="setting-option">

                  <div>

                    <strong>
                      High Risk Alerts
                    </strong>

                    <p>
                      Receive alerts when high-risk activity is detected.
                    </p>

                  </div>

                  <label className="switch">

                    <input
                      type="checkbox"
                      defaultChecked
                    />

                    <span></span>

                  </label>

                </div>

              </div>

            </div>

          )}

          {/* ACCOUNT */}

          {activeTab === "Account" && (

            <div className="settings-section">

              <div className="settings-section-header">

                <div>

                  <h2>
                    Account Settings
                  </h2>

                  <p>
                    Manage your AegisAI administrator account.
                  </p>

                </div>

                <User size={20} />

              </div>

              <div className="settings-form">

                <div className="form-group">

                  <label>
                    Display Name
                  </label>

                  <input
                    type="text"
                    defaultValue="Security Analyst"
                  />

                </div>

                <div className="form-group">

                  <label>
                    Role
                  </label>

                  <input
                    type="text"
                    value="Administrator"
                    readOnly
                  />

                </div>

              </div>

            </div>

          )}

          {/* DATA SOURCES */}

          {activeTab === "Data Sources" && (

            <div className="settings-section">

              <div className="settings-section-header">

                <div>

                  <h2>
                    Data Sources
                  </h2>

                  <p>
                    Manage connected security monitoring sources.
                  </p>

                </div>

                <Database size={20} />

              </div>

              <div className="settings-options">

                {dataSources.map((source) => (

                  <div
                    className="setting-option"
                    key={source.id}
                  >

                    <div>

                      <strong>
                        {source.name}
                      </strong>

                      <p>
                        {source.description}
                      </p>

                      <small>
                        {source.events.toLocaleString()} events • Last connected: {source.lastConnected}
                      </small>

                    </div>

                    <div>

                      <span>
                        {source.status}
                      </span>

                      <button
                        onClick={() =>
                          setSelectedSource(source)
                        }
                      >
                        Configure
                      </button>

                    </div>

                  </div>

                ))}

              </div>

              {/* SOURCE DETAILS */}

              {selectedSource && (

                <div className="settings-section source-details">

                  <div className="settings-section-header">

                    <div>

                      <h2>
                        {selectedSource.name}
                      </h2>

                      <p>
                        Data source configuration and connection details.
                      </p>

                    </div>

                    <Database size={20} />

                  </div>

                  <div className="settings-form">

                    <div className="form-group">

                      <label>
                        Status
                      </label>

                      <input
                        type="text"
                        value={selectedSource.status}
                        readOnly
                      />

                    </div>

                    <div className="form-group">

                      <label>
                        Events
                      </label>

                      <input
                        type="text"
                        value={selectedSource.events.toLocaleString()}
                        readOnly
                      />

                    </div>

                    <div className="form-group">

                      <label>
                        Last Connected
                      </label>

                      <input
                        type="text"
                        value={selectedSource.lastConnected}
                        readOnly
                      />

                    </div>

                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>

                    <button
                      className="save-settings"
                      onClick={() =>
                        toggleDataSource(selectedSource.id)
                      }
                    >
                      {selectedSource.status === "Offline"
                        ? "Connect"
                        : "Disconnect"}
                    </button>

                    <button
                      className="save-settings"
                      onClick={() =>
                        setSelectedSource(null)
                      }
                    >
                      Close Details
                    </button>

                  </div>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Settings;