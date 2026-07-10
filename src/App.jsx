import './App.css'
import Personal from './components/Personal'
import Experience from './components/Experience'
import Education from './components/Education'

function App() {

  return (
    <>
      <h1>CV</h1>
      <div className="wrapper">
        <Personal />
        <Education />
        <Experience />
      </div>
    </>
  )
}

export default App
