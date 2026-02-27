import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { id: 1, label: 'Total Users', value: '1,284', icon: '👤', color: '#4A90E2' },
    { id: 2, label: 'Revenue', value: '$12,450', icon: '💰', color: '#47C281' },
    { id: 3, label: 'Active Sessions', value: '432', icon: '⏱️', color: '#F5A623' },
    { id: 4, label: 'Pending Tasks', value: '12', icon: '📋', color: '#D0021B' },
  ];

  const handleLogout = () => {
    navigate('/'); 
  };

  return (
    <div className="dashboard-wrapper">
      <nav className="sidebar">
        <div className="sidebar-logo">AdminPanel</div>
        <ul className="sidebar-links">
          <li className="active">Dashboard</li>
          <li>Analytics</li>
          <li>Users</li>
          <li>Settings</li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      <main className="main-content">
        <header className="top-bar">
          <h1>Dashboard Overview</h1>
          <div className="user-profile">
            <span>Welcome, Admin</span>
            <div className="avatar"></div>
          </div>
        </header>

        <section className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.label}</h3>
                <p>{stat.value}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Action</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Doe</td>
                  <td>Logged In</td>
                  <td>Oct 24, 2026</td>
                  <td><span className="status-badge success">Complete</span></td>
                </tr>
                <tr>
                  <td>Sarah Smith</td>
                  <td>Updated Profile</td>
                  <td>Oct 23, 2026</td>
                  <td><span className="status-badge pending">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;