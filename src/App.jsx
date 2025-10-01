import React, { useState } from "react";

// Mini bar chart component
const MiniBarChart = ({ values = [] }) => {
  const max = Math.max(...values, 1);
  const w = 300;
  const h = 90;
  const pad = 8;
  const bw = (w - pad * 2) / values.length - 6;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24">
      {values.map((v, i) => {
        const barH = (v / max) * (h - 20);
        const x = pad + i * (bw + 6);
        const y = h - barH - 10;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={bw}
            height={barH}
            rx="4"
            className="transition-all duration-300 hover:opacity-80"
            style={{ fill: "currentColor" }}
          />
        );
      })}
    </svg>
  );
};

// Sidebar nav item
const NavItem = ({ label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`text-left p-2 rounded-md flex items-center justify-between hover:bg-gray-50 transition ${
      active ? "bg-gray-100 font-medium" : ""
    }`}
  >
    <span>{label}</span>
    {badge && <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded">{badge}</span>}
  </button>
);

// Stat card component
const StatCard = ({ title, value, children }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition flex-1">
    <div className="text-sm text-gray-500">{title}</div>
    <div className="text-2xl font-bold mt-2">{value}</div>
    <div className="mt-3 text-xs text-gray-400">{children}</div>
  </div>
);

export default function App() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [results, setResults] = useState([]);

  // Hardcoded users
  const users = [
    { username: "Tee Wizzy", password: "wizzy123", role: "admin" },
    { username: "Dev Sparko", password: "sparko123", role: "teacher" },
    { username: "Student Demo", password: "student123", role: "student" },
  ];

  const stats = { students: 862, teachers: 48, payments: 1240, attendance: 93 };

  const students = [
    { id: 1, name: "Aisha Bah", cls: "JSS 1", status: "Active" },
    { id: 2, name: "Modou Ceesay", cls: "SS 2", status: "Active" },
    { id: 3, name: "Fatou Jallow", cls: "JSS 3", status: "Pending" },
    { id: 4, name: "Alieu Suso", cls: "SS 1", status: "Active" },
  ];

  const teachers = [
    { id: 1, name: "Mr. Conteh", subject: "Maths" },
    { id: 2, name: "Mrs. Gomez", subject: "English" },
    { id: 3, name: "Ms. Jammeh", subject: "Science" },
  ];

  const payments = [
    { id: 1, student: "Aisha Bah", amount: "$120", date: "2025-09-01", status: "Paid" },
    { id: 2, student: "Modou Ceesay", amount: "$0", date: "2025-09-05", status: "Due" },
    { id: 3, student: "Fatou Jallow", amount: "$60", date: "2025-09-03", status: "Partial" },
  ];

  const teacherPages = [
    { key: "results", label: "Results" },
    { key: "announcements", label: "Announcements" },
    { key: "pastPapers", label: "Past Papers" },
    { key: "report", label: "Report" },
  ];

  const adminPages = [
    { key: "management", label: "Management" },
    { key: "announcements", label: "Announcements" },
    { key: "admissions", label: "Admissions" },
    { key: "attendance", label: "Attendance" },
    { key: "academicProgress", label: "Academic Progress" },
    { key: "finances", label: "Finances" },
    { key: "records", label: "Records" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const found = users.find(
      (u) => u.username.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setUser({ name: found.username, role: found.role });
      setPage("dashboard");
      setEmail("");
      setPassword("");
    } else {
      setError("Invalid credentials");
    }
  };

  const logout = () => {
    setUser(null);
    setPage("dashboard");
  };

  const Header = () => (
    <header className="flex items-center justify-between bg-white/60 backdrop-blur p-3 shadow-sm rounded-md">
      <div className="flex items-center gap-3">
        <button
          className="p-2 rounded hover:bg-gray-100"
          onClick={() => setSidebarOpen(true)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">School Management</h1>
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-2">
            <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow">{user.name[0].toUpperCase()}</div>
            <div className="text-sm">{user.name} <span className="text-xs text-gray-500">({user.role})</span></div>
            <button onClick={logout} className="ml-2 px-2 py-1 rounded bg-gray-50 hover:bg-gray-100 text-sm">Logout</button>
          </div>
        ) : (
          <div className="text-sm text-gray-500">Not logged in</div>
        )}
      </div>
    </header>
  );

  const Sidebar = () => (
    <>
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-30" onClick={() => setSidebarOpen(false)}></div>}
      <aside className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-md p-3 z-40 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 text-white w-10 h-10 rounded flex items-center justify-center shadow">🎓</div>
            <div>
              <div className="font-semibold">School System</div>
              <div className="text-xs text-gray-500">Dashboard</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-gray-100 rounded">✖</button>
        </div>

        <nav className="flex flex-col gap-1">
          <NavItem label="Dashboard" active={page === "dashboard"} onClick={() => { setPage("dashboard"); setSidebarOpen(false); }} />
          <NavItem label="Students" active={page === "students"} onClick={() => { setPage("students"); setSidebarOpen(false); }} />
          <NavItem label="Teachers" active={page === "teachers"} onClick={() => { setPage("teachers"); setSidebarOpen(false); }} />
          <NavItem label="Payments" active={page === "payments"} onClick={() => { setPage("payments"); setSidebarOpen(false); }} />

          {user && user.role === "teacher" && teacherPages.map(p => (
            <NavItem key={p.key} label={p.label} active={page === p.key} onClick={() => { setPage(p.key); setSidebarOpen(false); }} />
          ))}

          {user && user.role === "admin" && adminPages.map(p => (
            <NavItem key={p.key} label={p.label} active={page === p.key} onClick={() => { setPage(p.key); setSidebarOpen(false); }} />
          ))}
        </nav>
      </aside>
    </>
  );

  // Login view
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-500 to-red-400 p-4 md:p-8">
        <Sidebar />
        <div className="max-w-7xl mx-auto">
          <Header />
          <main className="mt-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden mx-auto">
              <div className="bg-red-700 p-8 text-center text-white rounded-t-xl">
                <div className="flex justify-center mb-2">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">🎓</div>
                </div>
                <h2 className="text-2xl font-bold">School Management System</h2>
                <p className="mt-1 text-sm opacity-90">Welcome back! Please login to your account.</p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Username</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded-lg" placeholder="Enter username" type="text" autoComplete="username" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Password</label>
                  <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded-lg" placeholder="Enter password" type="password" autoComplete="current-password" />
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                    Remember me
                  </label>
                  <div className="ml-auto text-sm text-blue-600 hover:underline cursor-pointer">Forgot Password?</div>
                </div>

                {error && <div className="text-red-600 text-sm">{error}</div>}

                <button type="button" onClick={handleLogin} className="w-full bg-red-700 text-white py-3 rounded-lg font-medium hover:brightness-95 transition">Login</button>
              </div>

              <div className="p-4 text-center text-xs text-gray-400">
                Demo users:<br />Tee Wizzy / wizzy123<br />Dev Sparko / sparko123<br />Student Demo / student123
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Main dashboard/app
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-500 to-red-400 p-4 md:p-8">
      <Sidebar />
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-4 space-y-4">
          {/* Dashboard */}
          {page === "dashboard" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <StatCard title="Students" value={stats.students}>Total students registered</StatCard>
                <StatCard title="Teachers" value={stats.teachers}>Total active teachers</StatCard>
                <StatCard title="Payments" value={stats.payments}>Payments processed this month</StatCard>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="font-semibold mb-2">Monthly activity</h3>
                <MiniBarChart values={[50, 80, 60, 90, 120, 70]} />
              </div>
            </>
          )}

          {/* Students */}
          {page === "students" && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3">Students</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2">#</th>
                    <th className="py-2">Name</th>
                    <th className="py-2">Class</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50 transition">
                      <td className="py-2">{s.id}</td>
                      <td className="py-2">{s.name}</td>
                      <td className="py-2">{s.cls}</td>
                      <td className="py-2">{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Teachers */}
          {page === "teachers" && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3">Teachers</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2">#</th>
                    <th className="py-2">Name</th>
                    <th className="py-2">Subject</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50 transition">
                      <td className="py-2">{t.id}</td>
                      <td className="py-2">{t.name}</td>
                      <td className="py-2">{t.subject}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Payments */}
          {page === "payments" && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3">Payments</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2">#</th>
                    <th className="py-2">Student</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2">Date</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition">
                      <td className="py-2">{p.id}</td>
                      <td className="py-2">{p.student}</td>
                      <td className="py-2">{p.amount}</td>
                      <td className="py-2">{p.date}</td>
                      <td className="py-2">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Teacher Results */}
          {user.role === "teacher" && page === "results" && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3">Enter Student Results</h3>
              <div className="flex gap-2 mb-3">
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="p-2 border rounded"
                >
                  <option value="">Select Class</option>
                  {[...new Set(students.map((s) => s.cls))].map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
              {selectedClass && (
                <>
                  {students.filter(s => s.cls === selectedClass).map(s => {
                    const existing = results.find(r => r.studentId === s.id && r.cls === selectedClass) || {};
                    return (
                      <div key={s.id} className="flex gap-2 mb-2 items-center">
                        <div className="w-32">{s.name}</div>
                        <input
                          type="text"
                          placeholder="Subject"
                          defaultValue={existing.subject || ""}
                          onChange={(e) => {
                            const idx = results.findIndex(r => r.studentId === s.id && r.cls === selectedClass);
                            if (idx >= 0) results[idx].subject = e.target.value;
                            else results.push({ studentId: s.id, cls: selectedClass, subject: e.target.value, mark: existing.mark || 0 });
                            setResults([...results]);
                          }}
                          className="border p-1 rounded w-32"
                        />
                        <input
                          type="number"
                          placeholder="Mark"
                          defaultValue={existing.mark || ""}
                          onChange={(e) => {
                            const idx = results.findIndex(r => r.studentId === s.id && r.cls === selectedClass);
                            if (idx >= 0) results[idx].mark = parseInt(e.target.value);
                            else results.push({ studentId: s.id, cls: selectedClass, subject: existing.subject || "", mark: parseInt(e.target.value) });
                            setResults([...results]);
                          }}
                          className="border p-1 rounded w-20"
                        />
                      </div>
                    );
                  })}
                  <button
                    onClick={() => alert("Results saved!")}
                    className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                  >
                    Save Results
                  </button>
                </>
              )}
            </div>
          )}

          {/* Student view of results */}
          {user.role === "student" && page === "results" && (
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-3">My Results</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="py-2">Subject</th>
                    <th className="py-2">Mark</th>
                  </tr>
                </thead>
                <tbody>
                  {results.filter(r => r.studentId === students.find(s => s.name === user.name)?.id).map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition">
                      <td className="py-2">{r.subject}</td>
                      <td className="py-2">{r.mark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Teacher/Student other pages */}
          {page === "announcements" && <div className="bg-white p-4 rounded-lg shadow-sm">Announcements section</div>}
          {page === "pastPapers" && <div className="bg-white p-4 rounded-lg shadow-sm">Past papers section</div>}
          {page === "report" && <div className="bg-white p-4 rounded-lg shadow-sm">Reports section</div>}

          {/* Admin pages */}
          {user.role === "admin" && page === "management" && <div className="bg-white p-4 rounded-lg shadow-sm">Admin Management Panel</div>}
          {user.role === "admin" && page === "admissions" && <div className="bg-white p-4 rounded-lg shadow-sm">Admissions & Enrollment</div>}
          {user.role === "admin" && page === "attendance" && <div className="bg-white p-4 rounded-lg shadow-sm">Attendance Monitoring</div>}
          {user.role === "admin" && page === "academicProgress" && <div className="bg-white p-4 rounded-lg shadow-sm">Academic Progress Tracking</div>}
          {user.role === "admin" && page === "finances" && <div className="bg-white p-4 rounded-lg shadow-sm">Financial Management</div>}
          {user.role === "admin" && page === "records" && <div className="bg-white p-4 rounded-lg shadow-sm">School Records Maintenance</div>}
        </main>
      </div>
    </div>
  );
}
 