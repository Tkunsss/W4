import pnLogo from "./assets/pn-logo.png";
import { JAVA_RESULTS, PYTHON_RESULTS, HTML_RESULTS, ENGLISH_RESULTS, getStats } from "./data";

function App() {
  const javaStats = getStats(JAVA_RESULTS);
  const pythonStats = getStats(PYTHON_RESULTS);
  const htmlStats = getStats(HTML_RESULTS);
  const englishStats = getStats(ENGLISH_RESULTS);

  return (
    <>
      <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for (Joe biden)</h1>
      </header>

      <main className="scores-container">
        <div className="scores">
          <h1>Java</h1>
          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {JAVA_RESULTS.map((student, index) => (
                <tr key={index}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="score-container">
            <div className="score-card">
              <h3>Min</h3>
              <p>{javaStats.min}</p>
            </div>
            <div className="score-card">
              <h3>Average</h3>
              <p>{javaStats.avg.toFixed(2)}</p>
            </div>
            <div className="score-card">
              <h3>Max</h3>
              <p>{javaStats.max}</p>
            </div>
          </div>
        </div>

        <div className="scores">
          <h1>Python</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {PYTHON_RESULTS.map((student, index) => (
                <tr key={index}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="score-container">
            <div className="score-card">
              <h3>Min</h3>
              <p>{pythonStats.min}</p>
            </div>
            <div className="score-card">
              <h3>Average</h3>
              <p>{pythonStats.avg.toFixed(2)}</p>
            </div>
            <div className="score-card">
              <h3>Max</h3>
              <p>{pythonStats.max}</p>
            </div>
          </div>
        </div>

        <div className="scores">
          <h1>HTML</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {HTML_RESULTS.map((student, index) => (
                <tr key={index}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="score-container">
            <div className="score-card">
              <h3>Min</h3>
              <p>{htmlStats.min}</p>
            </div>
            <div className="score-card">
              <h3>Average</h3>
              <p>{htmlStats.avg.toFixed(2)}</p>
            </div>
            <div className="score-card">
              <h3>Max</h3>
              <p>{htmlStats.max}</p>
            </div>
          </div>
        </div>

        <div className="scores">
          <h1>English</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {ENGLISH_RESULTS.map((student, index) => (
                <tr key={index}>
                  <td>{student.firstName}</td>
                  <td>{student.lastName}</td>
                  <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="score-container">
            <div className="score-card">
              <h3>Min</h3>
              <p>{englishStats.min}</p>
            </div>
            <div className="score-card">
              <h3>Average</h3>
              <p>{englishStats.avg.toFixed(2)}</p>
            </div>
            <div className="score-card">
              <h3>Max</h3>
              <p>{englishStats.max}</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;

