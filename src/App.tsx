
import { Routes, Route } from "react-router-dom"
import Community from "./pages/Community"
import Home from "./pages/Home"
import MyProject from "./pages/MyProject"
import Preview from "./pages/Preview"
import Pricing from "./pages/Pricing"
import Projects from "./pages/Projects"
import View from "./pages/View"
import Navbar from "./components/Navbar"


const App = () => {
  return (
    <div className="text-white">
      <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        <Route path="/projects/:projectId" element={<Projects/>}/>
        <Route path="/projects" element={<MyProject/>}/>
        <Route path="/projects/:projectId" element={<Preview/>}/>
        <Route path="/projects/:projectId/:versionId" element={<Preview/>}/>
        <Route path="/community" element={<Community/>}/>
        <Route path="/view/:projectId" element={<View/>}/>
      </Routes>
      </>
    </div>
  )
}

export default App
