const { useState, useEffect } = React;

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  // Format with leading zero
  const formatTime = (num) => (num < 10 ? "0" + num : num);

  const hours = formatTime(time.getHours());
  const minutes = formatTime(time.getMinutes());
  const seconds = formatTime(time.getSeconds());

  const date = time.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Inline Styles
  const styles = {
    body: {
      backgroundColor: "#0a192f",
      color: "#64ffda",
      fontFamily: "'Courier New', monospace",
      height: "100vh",
      margin: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
    },
    clockBox: {
      backgroundColor: "#112240",
      padding: "25px 50px",
      borderRadius: "10px",
      boxShadow: "0 0 25px rgba(100, 255, 218, 0.3)",
      textAlign: "center",
    },
    title: {
      fontSize: "2rem",
      marginBottom: "20px",
      color: "#ccd6f6",
    },
    time: {
      fontSize: "4rem",
      fontWeight: "bold",
      letterSpacing: "3px",
      marginBottom: "15px",
    },
    date: {
      fontSize: "1.2rem",
      color: "#a8b2d1",
    },
  };

  return (
    <div style={styles.body}>
      <div style={styles.clockBox}>
        <h1 style={styles.title}>Digital Clock</h1>
        <div style={styles.time}>
          {hours}:{minutes}:{seconds}
        </div>
        <div style={styles.date}>{date}</div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
