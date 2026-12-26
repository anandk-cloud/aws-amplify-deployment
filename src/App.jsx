import './App.css'

function App() {
  return (
    <div className="container">
      <nav>
        <h2>CloudDeploy V2</h2>
        <span>AWS Amplify Project</span>
      </nav>

      <main>
        <div className="badge">✓ Deployment Ready</div>

        <h1>
          Welcome to <span>CloudDeploy V2</span>
        </h1>

        
          <p>
             Successfully deployed using AWS Amplify CI/CD!
          </p>
        

        <div className="card">
          <h3>Application Status</h3>
          <p>Frontend: React</p>
          <p>Build Tool: Vite</p>
          <p>Hosting: AWS Amplify (Upcoming)</p>
          <p>CI/CD: GitHub Integration (Upcoming)</p>
        </div>

        <footer>
          AWS Amplify Deployment Practice | 2026
        </footer>
      </main>
    </div>
  )
}

export default App