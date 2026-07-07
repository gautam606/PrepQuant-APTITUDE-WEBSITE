import { Navbar } from "../Components/Navbar/Navbar.jsx";
import { Backgroundmain } from "./Backgroundmain.jsx";
import { About } from "./About.jsx";
import { Footer } from "./Footer.jsx";
import { Infobox } from "./Infobox.jsx";
import { Contact } from "./Contact.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Backgroundmain />
      <div id="about"><About /></div>
      <div id="features"><Infobox /></div>
      <div id="contact"><Contact /></div>
      <Footer />
    </>
  );
}

export default Home;
