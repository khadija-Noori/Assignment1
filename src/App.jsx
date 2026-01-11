// first we should import our child to access it
import './App.css'
import Badge from './components/Badge'


function App() {
  

  return (
    <>
     <div>
      <header>It is my first Assignment</header>
      {/* in here we can access our child by this syntax  */}
      {/* props render by name of component that we render their props as attribiute */}
      <Badge label="Course" value="React"></Badge>
      <Badge label="Week" value="2"></Badge>
      <Badge label="Topic" value="components"></Badge>
      <Badge label="Level" value="Begnnier"></Badge>
     </div>
    </>
  )
}

export default App
