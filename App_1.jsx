import { useEffect, useState } from "react";

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #13131a;
    --surface2: #1c1c28;
    --border: #2a2a3d;
    --accent: #6c63ff;
    --accent2: #ff6584;
    --text: #e8e8f0;
    --muted: #7070a0;
    --green: #2dd4a0;
    --radius: 14px;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background:
      radial-gradient(ellipse 60% 50% at 20% 20%, rgba(108,99,255,0.12) 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 80% 80%, rgba(255,101,132,0.08) 0%, transparent 70%),
      var(--bg);
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 40px;
    width: 100%;
    max-width: 440px;
    box-shadow: 0 8px 64px rgba(0,0,0,0.5);
  }

  .logo {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }
  .logo span { color: var(--accent); }

  .subtitle {
    color: var(--muted);
    font-size: 14px;
    margin-bottom: 32px;
  }

  label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 6px;
  }

  input {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px 16px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    outline: none;
    transition: border-color 0.2s;
    margin-bottom: 18px;
  }
  input:focus { border-color: var(--accent); }
  input::placeholder { color: var(--muted); }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 13px 24px;
    border-radius: 8px;
    border: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }

  .btn-primary {
    background: var(--accent);
    color: #fff;
    width: 100%;
  }
  .btn-primary:hover { background: #7c75ff; transform: translateY(-1px); }

  .btn-sm {
    padding: 8px 16px;
    font-size: 13px;
    background: var(--surface2);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 6px;
  }
  .btn-sm:hover { border-color: var(--accent); color: var(--accent); }

  .btn-book {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: #fff;
    padding: 9px 20px;
    font-size: 13px;
    font-weight: 600;
  }
  .btn-book:hover { opacity: 0.9; transform: translateY(-1px); }
  .btn-book:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  .hint {
    margin-top: 24px;
    padding: 16px;
    background: var(--surface2);
    border-radius: 8px;
    font-size: 13px;
    color: var(--muted);
    line-height: 1.7;
  }
  .hint strong { color: var(--text); }

  /* MAIN LAYOUT */
  .main {
    display: grid;
    grid-template-columns: 240px 1fr;
    min-height: 100vh;
  }

  .sidebar {
    background: var(--surface);
    border-right: 1px solid var(--border);
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .sidebar-logo {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 800;
    margin-bottom: 28px;
    padding-left: 12px;
  }
  .sidebar-logo span { color: var(--accent); }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border-radius: 8px;
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    background: none;
    font-family: 'DM Sans', sans-serif;
    width: 100%;
    text-align: left;
    transition: all 0.15s;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: rgba(108,99,255,0.15); color: var(--accent); }

  .nav-spacer { flex: 1; }

  .user-chip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    background: var(--surface2);
    border-radius: 8px;
    font-size: 13px;
  }

  .avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    flex-shrink: 0;
  }

  /* FIX: Replaced invalid "truncate: true" with proper CSS text truncation */
  .user-email {
    color: var(--text);
    font-size: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }

  .btn-logout {
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    font-size: 18px;
    padding: 2px;
    margin-left: auto;
    flex-shrink: 0;
  }
  .btn-logout:hover { color: var(--accent2); }

  /* CONTENT */
  .content {
    padding: 36px 40px;
    overflow-y: auto;
    background:
      radial-gradient(ellipse 50% 40% at 80% 10%, rgba(108,99,255,0.07) 0%, transparent 60%),
      var(--bg);
  }

  .page-header { margin-bottom: 32px; }

  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }

  .page-desc { color: var(--muted); font-size: 14px; }

  /* SEARCH BAR */
  .search-bar {
    display: flex;
    gap: 12px;
    align-items: flex-end;
    margin-bottom: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 24px;
  }
  .search-bar .field { flex: 1; }
  .search-bar input { margin-bottom: 0; }

  /* TRAINS GRID */
  .trains-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }

  .train-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: border-color 0.2s;
  }
  .train-card:hover { border-color: var(--accent); }

  .train-name {
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 700;
  }

  .train-route {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--muted);
    font-size: 14px;
  }

  .route-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }

  .route-line {
    flex: 1;
    height: 1px;
    background: repeating-linear-gradient(90deg, var(--border) 0px, var(--border) 4px, transparent 4px, transparent 8px);
  }

  .city { color: var(--text); font-weight: 500; }

  /* BOOKINGS */
  .bookings-list { display: flex; flex-direction: column; gap: 12px; }

  .booking-item {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .booking-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: rgba(108,99,255,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .booking-info { flex: 1; }
  .booking-title { font-weight: 500; font-size: 14px; margin-bottom: 3px; }
  .booking-meta { color: var(--muted); font-size: 13px; }

  .badge {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    background: rgba(45,212,160,0.12);
    color: var(--green);
  }

  /* ADMIN ADD FORM */
  .add-form {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 28px;
    margin-bottom: 32px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    gap: 14px;
    align-items: flex-end;
  }
  .add-form .field { display: flex; flex-direction: column; }
  .add-form input { margin-bottom: 0; }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  .empty {
    text-align: center;
    padding: 48px;
    color: var(--muted);
    font-size: 14px;
  }

  /* Toast notification */
  .toast {
    position: fixed;
    bottom: 28px;
    right: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 14px 20px;
    font-size: 14px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    z-index: 999;
    animation: slideIn 0.25s ease;
  }
  .toast.success { border-left: 3px solid var(--green); }
  .toast.error   { border-left: 3px solid var(--accent2); }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

const API = "http://localhost:5000";

// ── Toast helper ──────────────────────────────────────────────────────────────
function Toast({ msg, type }) {
  if (!msg) return null;
  return <div className={`toast ${type}`}>{msg}</div>;
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]           = useState(null);
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [loginError, setLoginError] = useState("");

  const [trains, setTrains]       = useState([]);
  const [bookings, setBookings]   = useState([]);

  const [from, setFrom]           = useState("");
  const [to, setTo]               = useState("");
  const [filtered, setFiltered]   = useState([]);
  const [activeTab, setActiveTab] = useState("trains");

  const [newTrain, setNewTrain]   = useState({ name: "", from: "", to: "" });

  const [toast, setToast]         = useState({ msg: "", type: "success" });
  const [booking, setBooking]     = useState(false); // prevent double-click

  // ── Show a toast for 3 seconds ──────────────────────────────────────────────
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "success" }), 3000);
  };

  // FIX: Trains are fetched only after a successful login, not on mount.
  // This avoids console errors when the server isn't running yet.
  const loadTrains = () => {
    fetch(`${API}/trains`)
      .then((r) => r.json())
      .then(setTrains)
      .catch(() => {}); // silently ignore if server is down
  };

  // FIX: Fetch only this user's bookings via /my-bookings/:email
  // instead of fetching all bookings and filtering client-side.
  const loadMyBookings = (userEmail) => {
    fetch(`${API}/my-bookings/${encodeURIComponent(userEmail)}`)
      .then((r) => r.json())
      .then(setBookings)
      .catch(() => {});
  };

  // Run on login
  useEffect(() => {
    if (user) {
      loadTrains();
      if (user.role === "user") loadMyBookings(user.email);
    }
  }, [user]);

  // ── LOGIN ───────────────────────────────────────────────────────────────────
  const login = () => {
    setLoginError("");
    fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid credentials");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setEmail("");
        setPassword("");
      })
      .catch(() => setLoginError("Invalid email or password."));
  };

  // ── SEARCH ──────────────────────────────────────────────────────────────────
  const handleSearch = () => {
    const result = trains.filter(
      (t) =>
        t.from.toLowerCase().includes(from.toLowerCase()) &&
        t.to.toLowerCase().includes(to.toLowerCase())
    );
    setFiltered(result);
  };

  const clearSearch = () => { setFrom(""); setTo(""); setFiltered([]); };

  // ── BOOK ────────────────────────────────────────────────────────────────────
  // FIX: Guard against double-clicks with `booking` flag.
  // FIX: Server returns error if already booked; shown as a toast.
  const bookTrain = (trainId) => {
    if (booking) return;
    setBooking(true);
    fetch(`${API}/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: user.email, trainId: String(trainId) }),
    })
      .then((r) => r.json().then((d) => ({ ok: r.ok, data: d })))
      .then(({ ok, data }) => {
        if (!ok) {
          showToast(data.message || "Booking failed.", "error");
        } else {
          setBookings((prev) => [...prev, data]);
          showToast("Seat confirmed! 🎉");
        }
      })
      .catch(() => showToast("Network error. Is the server running?", "error"))
      .finally(() => setBooking(false));
  };

  // ── ADD TRAIN (admin) ────────────────────────────────────────────────────────
  const addTrain = () => {
    if (!newTrain.name || !newTrain.from || !newTrain.to) {
      showToast("Please fill in all fields.", "error");
      return;
    }
    fetch(`${API}/add-train`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTrain),
    })
      .then((r) => r.json())
      .then((data) => {
        setTrains((prev) => [...prev, data]);
        setNewTrain({ name: "", from: "", to: "" });
        showToast(`Train "${data.name}" added.`);
      })
      .catch(() => showToast("Failed to add train.", "error"));
  };

  const displayTrains = filtered.length ? filtered : trains;
  const initials      = (e) => (e ? e[0].toUpperCase() : "?");

  // FIX: Compare IDs as strings to prevent type-mismatch (number vs string).
  const findTrain = (trainId) =>
    trains.find((t) => String(t.id) === String(trainId));

  // ── LOGOUT ──────────────────────────────────────────────────────────────────
  const logout = () => {
    setUser(null);
    setTrains([]);
    setBookings([]);
    setFiltered([]);
    setActiveTab("trains");
  };

  // ────────────────────────────────────────────────────────────────────────────
  // LOGIN SCREEN
  // ────────────────────────────────────────────────────────────────────────────
  if (!user) {
    return (
      <>
        <style>{styles}</style>
        <div className="page">
          <div className="card">
            <div className="logo">🚆 Rail<span>Go</span></div>
            <div className="subtitle">Sign in to book your journey</div>

            <label>Email</label>
            <input
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
            />

            <label>Password</label>
            <input
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
            />

            {loginError && (
              <p style={{ color: "var(--accent2)", fontSize: 13, marginBottom: 12 }}>
                ⚠ {loginError}
              </p>
            )}

            <button className="btn btn-primary" onClick={login}>
              Sign In →
            </button>

            <div className="hint">
              <strong>Test accounts:</strong><br />
              User &nbsp;→ user@test.com / 123<br />
              Admin → admin@test.com / admin
            </div>
          </div>
        </div>
      </>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // ADMIN SCREEN
  // ────────────────────────────────────────────────────────────────────────────
  if (user.role === "admin") {
    return (
      <>
        <style>{styles}</style>
        <Toast {...toast} />
        <div className="main">
          <nav className="sidebar">
            <div className="sidebar-logo">🚆 Rail<span>Go</span></div>
            <button className="nav-item active">🛠 Manage Trains</button>
            <div className="nav-spacer" />
            <div className="user-chip">
              <div className="avatar">{initials(user.email)}</div>
              <div className="user-email">{user.email}</div>
              <button className="btn-logout" onClick={logout} title="Logout">↩</button>
            </div>
          </nav>

          <main className="content">
            <div className="page-header">
              <div className="page-title">Admin Panel</div>
              <div className="page-desc">Manage train listings across the network</div>
            </div>

            {/* Add Train Form */}
            <div className="add-form">
              <div className="field">
                <label>Train Name</label>
                <input
                  placeholder="Express 303"
                  value={newTrain.name}
                  onChange={(e) => setNewTrain({ ...newTrain, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label>From</label>
                <input
                  placeholder="City"
                  value={newTrain.from}
                  onChange={(e) => setNewTrain({ ...newTrain, from: e.target.value })}
                />
              </div>
              <div className="field">
                <label>To</label>
                <input
                  placeholder="City"
                  value={newTrain.to}
                  onChange={(e) => setNewTrain({ ...newTrain, to: e.target.value })}
                />
              </div>
              <button className="btn btn-book" onClick={addTrain} style={{ marginBottom: 0 }}>
                + Add
              </button>
            </div>

            <div className="section-title">All Trains ({trains.length})</div>

            {trains.length === 0 ? (
              <div className="empty">No trains added yet.</div>
            ) : (
              <div className="trains-grid">
                {trains.map((t) => (
                  <div className="train-card" key={t.id}>
                    <div className="train-name">{t.name}</div>
                    <div className="train-route">
                      <span className="city">{t.from}</span>
                      <div className="route-dot" />
                      <div className="route-line" />
                      <div className="route-dot" style={{ background: "var(--accent2)" }} />
                      <span className="city">{t.to}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // USER SCREEN
  // ────────────────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{styles}</style>
      <Toast {...toast} />
      <div className="main">
        <nav className="sidebar">
          <div className="sidebar-logo">🚆 Rail<span>Go</span></div>
          <button
            className={`nav-item ${activeTab === "trains" ? "active" : ""}`}
            onClick={() => setActiveTab("trains")}
          >
            🚉 Trains
          </button>
          <button
            className={`nav-item ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            🎫 My Bookings
            {bookings.length > 0 && (
              <span style={{
                marginLeft: "auto",
                background: "var(--accent)",
                color: "#fff",
                borderRadius: 12,
                padding: "2px 7px",
                fontSize: 11,
              }}>
                {bookings.length}
              </span>
            )}
          </button>
          <div className="nav-spacer" />
          <div className="user-chip">
            <div className="avatar">{initials(user.email)}</div>
            <div className="user-email">{user.email}</div>
            <button className="btn-logout" onClick={logout} title="Logout">↩</button>
          </div>
        </nav>

        <main className="content">
          {/* ── TRAINS TAB ── */}
          {activeTab === "trains" && (
            <>
              <div className="page-header">
                <div className="page-title">Find Trains</div>
                <div className="page-desc">Search and book seats across the network</div>
              </div>

              <div className="search-bar">
                <div className="field">
                  <label>From</label>
                  <input
                    placeholder="Origin city"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <div className="field">
                  <label>To</label>
                  <input
                    placeholder="Destination city"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <button className="btn btn-book" onClick={handleSearch}>Search</button>
                {filtered.length > 0 && (
                  <button className="btn btn-sm" onClick={clearSearch}>Clear</button>
                )}
              </div>

              {displayTrains.length === 0 ? (
                <div className="empty">No trains found for this route.</div>
              ) : (
                <div className="trains-grid">
                  {displayTrains.map((t) => {
                    // FIX: Check if user already booked this train to disable the button
                    const alreadyBooked = bookings.some(
                      (b) => String(b.trainId) === String(t.id)
                    );
                    return (
                      <div className="train-card" key={t.id}>
                        <div className="train-name">{t.name}</div>
                        <div className="train-route">
                          <span className="city">{t.from}</span>
                          <div className="route-dot" />
                          <div className="route-line" />
                          <div className="route-dot" style={{ background: "var(--accent2)" }} />
                          <span className="city">{t.to}</span>
                        </div>
                        <button
                          className="btn btn-book"
                          onClick={() => bookTrain(t.id)}
                          disabled={alreadyBooked || booking}
                        >
                          {alreadyBooked ? "✓ Booked" : "Book Seat →"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* ── BOOKINGS TAB ── */}
          {activeTab === "bookings" && (
            <>
              <div className="page-header">
                <div className="page-title">My Bookings</div>
                <div className="page-desc">
                  {bookings.length} reservation{bookings.length !== 1 ? "s" : ""}
                </div>
              </div>

              {bookings.length === 0 ? (
                <div className="empty">
                  <p style={{ fontSize: 40, marginBottom: 12 }}>🎫</p>
                  No bookings yet. Go book a train!
                </div>
              ) : (
                <div className="bookings-list">
                  {bookings.map((b) => {
                    // FIX: String comparison for id matching
                    const train = findTrain(b.trainId);
                    return (
                      <div className="booking-item" key={b.id}>
                        <div className="booking-icon">🚆</div>
                        <div className="booking-info">
                          <div className="booking-title">
                            {train
                              ? `${train.name} — ${train.from} → ${train.to}`
                              : `Train #${b.trainId}`}
                          </div>
                          <div className="booking-meta">
                            Seat {b.seatNumber} &nbsp;·&nbsp; PNR: {b.id}
                          </div>
                        </div>
                        <span className="badge">{b.status}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
