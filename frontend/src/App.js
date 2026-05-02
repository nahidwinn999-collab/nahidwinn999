import React, { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("access") || "");
  const [applications, setApplications] = useState([]);

  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const loadApplications = () => {
    if (!token) return;

    fetch(`${API}/applications/`, { headers: authHeaders })
      .then((res) => res.json())
      .then((data) => setApplications(Array.isArray(data) ? data : []));
  };

  useEffect(() => {
    loadApplications();
  }, [token]);

  const registerUser = (e) => {
    e.preventDefault();

    fetch(`${API}/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: regUsername,
        email: regEmail,
        password: regPassword,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        alert("Тіркелу сәтті өтті!");
        setRegUsername("");
        setRegEmail("");
        setRegPassword("");
      })
      .catch(() => alert("Тіркелу кезінде қате шықты"));
  };

  const loginUser = (e) => {
    e.preventDefault();

    fetch(`${API}/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: loginUsername,
        password: loginPassword,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        setToken(data.access);
        setLoginUsername("");
        setLoginPassword("");
      })
      .catch(() => alert("Қолданушы аты немесе құпия сөз қате"));
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setToken("");
    setApplications([]);
  };

  const submitApplication = (e) => {
    e.preventDefault();

    fetch(`${API}/applications/`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        title,
        description,
        status: "new",
      }),
    }).then(() => {
      setTitle("");
      setDescription("");
      loadApplications();
    });
  };

  const statusText = (status) => {
    if (status === "new") return "Жаңа";
    if (status === "in_progress") return "Қаралуда";
    return "Аяқталды";
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>Tugyl</h1>
          <p style={styles.headerText}>
            Азаматтардың өтініштерін тіркеу және өңдеу жүйесі
          </p>
        </div>

        {token && (
          <button onClick={logout} style={styles.logoutButton}>
            Шығу
          </button>
        )}
      </header>

      <main style={styles.main}>
        {!token ? (
          <>
            <section style={styles.hero}>
              <div>
                <h2 style={styles.heroTitle}>Онлайн өтініш беру платформасы</h2>
                <p style={styles.heroText}>
                  Жүйе азаматтардың өтініштерін қабылдауға, сақтауға және олардың
                  қаралу мәртебесін бақылауға арналған.
                </p>
              </div>
            </section>

            <section style={styles.authGrid}>
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Тіркелу</h2>
                <p style={styles.smallText}>Жаңа аккаунт құру</p>

                <form onSubmit={registerUser}>
                  <input
                    placeholder="Қолданушы аты"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <input
                    placeholder="Email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Құпия сөз"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <button style={styles.primaryButton}>Тіркелу</button>
                </form>
              </div>

              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Кіру</h2>
                <p style={styles.smallText}>Жеке кабинетке кіру</p>

                <form onSubmit={loginUser}>
                  <input
                    placeholder="Қолданушы аты"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Құпия сөз"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <button style={styles.secondaryButton}>Кіру</button>
                </form>
              </div>
            </section>

            <ContactBlock />
          </>
        ) : (
          <>
            <section style={styles.hero}>
              <h2 style={styles.heroTitle}>Жеке кабинет</h2>
              <p style={styles.heroText}>
                Өтінішіңізді жіберіп, оның қаралу мәртебесін бақылаңыз.
              </p>
            </section>

            <section style={styles.dashboardGrid}>
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Жаңа өтініш</h2>

                <form onSubmit={submitApplication}>
                  <input
                    placeholder="Өтініш тақырыбы"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={styles.input}
                    required
                  />

                  <textarea
                    placeholder="Өтініш мәтіні"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={styles.textarea}
                    required
                  />

                  <button style={styles.primaryButton}>Жіберу</button>
                </form>
              </div>

              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Статистика</h2>

                <div style={styles.statBox}>
                  <span>Барлығы</span>
                  <b>{applications.length}</b>
                </div>

                <div style={styles.statBox}>
                  <span>Жаңа</span>
                  <b>{applications.filter((a) => a.status === "new").length}</b>
                </div>

                <div style={styles.statBox}>
                  <span>Қаралуда</span>
                  <b>{applications.filter((a) => a.status === "in_progress").length}</b>
                </div>

                <div style={styles.statBox}>
                  <span>Аяқталды</span>
                  <b>{applications.filter((a) => a.status === "done").length}</b>
                </div>
              </div>
            </section>

            <section style={styles.card}>
              <h2 style={styles.cardTitle}>Менің өтініштерім</h2>

              {applications.length === 0 && (
                <p style={styles.emptyText}>Әзірге өтініш жоқ</p>
              )}

              {applications.map((app) => (
                <div key={app.id} style={styles.applicationCard}>
                  <div>
                    <h3 style={styles.applicationTitle}>{app.title}</h3>
                    <p style={styles.applicationText}>{app.description}</p>
                    <span style={styles.badge}>{statusText(app.status)}</span>
                  </div>
                </div>
              ))}
            </section>

            <ContactBlock />
          </>
        )}
      </main>
    </div>
  );
}

function ContactBlock() {
  return (
    <section style={styles.contactCard}>
      <div>
        <h2 style={styles.cardTitle}>Әкімшімен байланысу</h2>
        <p style={styles.smallText}>
          Егер жүйеге кіру немесе өтініш жіберу кезінде қиындық туындаса,
          әкімшіге хабарласыңыз.
        </p>
      </div>

      <div style={styles.contactInfo}>
        <p><b>Email:</b> admin@tugyl.kz</p>
        <p><b>Телефон:</b> +7 777 123 45 67</p>
        <p><b>Жұмыс уақыты:</b> Дүйсенбі–Жұма, 09:00–18:00</p>
      </div>
    </section>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    color: "#102033",
    background:
      "linear-gradient(135deg, #e0f2fe 0%, #f8fafc 45%, #ecfdf5 100%)",
  },

  header: {
    background: "linear-gradient(135deg, #0f172a, #2563eb, #0f766e)",
    color: "white",
    padding: "30px 70px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.18)",
  },

  logo: {
    margin: 0,
    fontSize: "42px",
    letterSpacing: "1px",
  },

  headerText: {
    margin: "8px 0 0",
    opacity: 0.9,
    fontSize: "16px",
  },

  logoutButton: {
    background: "white",
    color: "#1d4ed8",
    border: "none",
    padding: "12px 22px",
    borderRadius: "999px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  main: {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "40px 25px",
  },

  hero: {
    background: "rgba(255,255,255,0.88)",
    padding: "36px",
    borderRadius: "26px",
    marginBottom: "28px",
    boxShadow: "0 14px 35px rgba(15,23,42,0.09)",
    border: "1px solid rgba(255,255,255,0.7)",
  },

  heroTitle: {
    margin: 0,
    fontSize: "34px",
  },

  heroText: {
    color: "#526070",
    fontSize: "17px",
    lineHeight: "1.6",
    maxWidth: "750px",
  },

  authGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    marginBottom: "28px",
  },

  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "24px",
    marginBottom: "28px",
  },

  card: {
    background: "rgba(255,255,255,0.95)",
    padding: "28px",
    borderRadius: "24px",
    boxShadow: "0 14px 35px rgba(15,23,42,0.08)",
    border: "1px solid #e5e7eb",
  },

  contactCard: {
    background: "linear-gradient(135deg, #ffffff, #eff6ff)",
    padding: "28px",
    borderRadius: "24px",
    boxShadow: "0 14px 35px rgba(15,23,42,0.08)",
    border: "1px solid #dbeafe",
    display: "flex",
    justifyContent: "space-between",
    gap: "25px",
    marginTop: "28px",
  },

  cardTitle: {
    marginTop: 0,
    fontSize: "26px",
  },

  smallText: {
    color: "#64748b",
    lineHeight: "1.5",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "14px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    boxSizing: "border-box",
    fontSize: "15px",
    outline: "none",
  },

  textarea: {
    width: "100%",
    height: "135px",
    padding: "15px",
    marginBottom: "14px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    boxSizing: "border-box",
    fontSize: "15px",
    outline: "none",
  },

  primaryButton: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    border: "none",
    padding: "13px 26px",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  secondaryButton: {
    background: "linear-gradient(135deg, #0f766e, #059669)",
    color: "white",
    border: "none",
    padding: "13px 26px",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  statBox: {
    background: "#f1f5f9",
    padding: "16px",
    borderRadius: "16px",
    marginBottom: "12px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "16px",
  },

  applicationCard: {
    borderTop: "1px solid #e5e7eb",
    padding: "18px 0",
  },

  applicationTitle: {
    margin: "0 0 8px",
    fontSize: "20px",
  },

  applicationText: {
    color: "#475569",
    lineHeight: "1.5",
  },

  badge: {
    display: "inline-block",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "8px 14px",
    borderRadius: "999px",
    fontWeight: "bold",
  },

  emptyText: {
    color: "#64748b",
  },

  contactInfo: {
    minWidth: "280px",
    background: "white",
    padding: "18px",
    borderRadius: "18px",
    border: "1px solid #e5e7eb",
  },
};

export default App;