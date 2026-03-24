import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Jobs from "./Components/Jobs";
import International from "./Components/International";
import Blog from "./Components/Blog";
import About from "./Components/About";
import Career from "./Components/Career";
import Footer from "./Components/Footer";
import Gov from "./Components/Gov";
import Noidacenter from "./Components/Noidacenter";
import Punecenter from "./Components/Punecenter";
import Chandigrahcenter from "./Components/Chandigrahcenter";
import Bangalorecenter from "./Components/Bangalorecenter";
import Kurukshetracenter from "./Components/Kurukshetracenter";
import Truckdetails from "./Components/Truckdetails";
import Excavatortrenching from "./Components/Excavatortrenching";
import Excavatorhydraulic from "./Components/Excavatorhydraulic";
import Foreman from "./Components/Foreman";
import Welder from "./Components/Welder";
import Floatingicons from "./Components/Floatingicons";
import MagicGlobal from "./Components/MagicGlobal";


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Floatingicons/>
      <Routes>
        <Route
          path="/"
          element={
            <>
              
              <Hero />
              <Jobs />
             
            </>

            
          }
        />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/international" element={<International />} />
        <Route path="/career" element={<Career />} />
        <Route path="/gov" element={<Gov />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
           <Route path="/noida" element={<Noidacenter />} />
            <Route path="/pune" element={<Punecenter />} />
             <Route path="/chandigarh" element={<Chandigrahcenter />} />
               <Route path="/bangalore" element={<Bangalorecenter />} />
               <Route path="/kurukshetra" element={<Kurukshetracenter />} />
                 <Route path="/kurukshetra" element={<Kurukshetracenter />} />
                   <Route path="/truckdetails" element={<Truckdetails />} />
                   <Route path="/excavator" element={<Excavatortrenching />} />
                   <Route path="/excavator2" element={<Excavatorhydraulic />} />
                 <Route path="/foreman" element={<Foreman />} />
                  <Route path="/welder" element={<Welder />} />
                   <Route path="/magicglobal" element={<MagicGlobal />} />
                 
      </Routes>
       <Footer />
    </BrowserRouter>
  );
}

export default App;