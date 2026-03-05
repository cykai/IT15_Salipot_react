import { useState } from "react";
import "./dashboard.css";

const stats = [
  { icon: "🍔", label: "Total Orders", value: "1,284", change: "+12%", up: true },
  { icon: "👥", label: "Active Students", value: "342", change: "+5%", up: true },
  { icon: "💰", label: "Revenue Today", value: "₱8,540", change: "+18%", up: true },
  { icon: "⏳", label: "Pending Orders", value: "23", change: "-3%", up: false },
];

const orders = [
  { id: "#1041", student: "Maria Santos",   item: "Burger Meal",      status: "completed", time: "2 min ago",  amount: "₱120" },
  { id: "#1040", student: "Juan dela Cruz", item: "Rice + Chicken",   status: "pending",   time: "5 min ago",  amount: "₱95"  },
  { id: "#1039", student: "Ana Reyes",      item: "Pasta Carbonara",  status: "preparing", time: "8 min ago",  amount: "₱140" },
  { id: "#1038", student: "Carlo Bautista", item: "Fries + Shake",    status: "completed", time: "12 min ago", amount: "₱110" },
  { id: "#1037", student: "Sofia Lim",      item: "Chicken Sandwich", status: "cancelled", time: "15 min ago", amount: "₱85"  },
  { id: "#1036", student: "Miguel Torres",  item: "Spaghetti",        status: "completed", time: "20 min ago", amount: "₱100" },
];

const navItems = [
  { icon: "🏠", label: "Dashboard" },
  { icon: "🍽️", label: "Menu"      },
  { icon: "📋", label: "Orders"    },
  { icon: "👥", label: "Students"  },
  { icon: "📊", label: "Reports"   },
  { icon: "⚙️", label: "Settings"  },
];

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dash-root">

      {/* ── Sidebar ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
        <div className="sidebar-logo">
          <span className="sidebar-logo-emoji">🍔🎓</span>
          {sidebarOpen && (
            <div className="sidebar-logo-text">
              <span className="sl-campus">CampUs</span>
              <span className="sl-bites">Bites</span>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${activeNav === item.label ? "active" : ""}`}
              onClick={() => setActiveNav(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? "◀" : "▶"}
        </button>
      </aside>

      {/* ── Main ── */}
      <main className="dash-main">

        {/* Header */}
        <header className="dash-header">
          <div className="header-left">
            <h1 className="dash-title">Dashboard</h1>
            <p className="dash-subtitle">Welcome back, Admin 👋</p>
          </div>
          <div className="header-right">
            <div className="search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input type="text" placeholder="Search orders..." />
            </div>
            <div className="header-avatar">A</div>
          </div>
        </header>

        {/* Stats */}
        <section className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-info">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
              <span className={`stat-change ${s.up ? "up" : "down"}`}>
                {s.change}
              </span>
            </div>
          ))}
        </section>

        {/* Orders Table */}
        <section className="orders-section">
          <div className="section-header">
            <h2 className="section-title">Recent Orders</h2>
            <button className="btn-viewall">View All →</button>
          </div>

          <div className="table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Student</th>
                  <th>Item</th>
                  <th>Amount</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o.id} style={{ animationDelay: `${0.3 + i * 0.06}s` }}>
                    <td className="order-id">{o.id}</td>
                    <td className="order-student">
                      <div className="student-avatar">{o.student.charAt(0)}</div>
                      {o.student}
                    </td>
                    <td>{o.item}</td>
                    <td className="order-amount">{o.amount}</td>
                    <td className="order-time">{o.time}</td>
                    <td>
                      <span className={`badge badge-${o.status}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}
