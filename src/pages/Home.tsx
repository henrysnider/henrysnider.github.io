import { ReactTyped } from "react-typed";
import '../styles/home.css'
import Category from "../components/Category";

function Home() {
  return (
    <main>
      <div className="centerText">
        <ReactTyped className="centerText-title"
          strings={["Hi!", "I'm Henry Snider"]}
          typeSpeed={100}
          backSpeed={100}
          startDelay={500}
          backDelay={1000}
          loop={true}
          showCursor={true}
        //          onComplete={(self) => self.cursor.remove()}
        />
        <span className="centerText-line">
          I'm passionate about software development, community, and the intersection between technology and the lives of individuals
        </span>

        <Category name="What I'm Up To" type="long" items={["sociology", "computerscience", "spanish", "debate"]} />
        {/* <Category name="Key Extracurriculars" type="long" items={["debate", "lifting"]} /> */}
        <Category name="Interests" type="short" items={["Reading", "Language", "Cooking", "Weightlifting"]} />
        <br />
        <Category name="Contact" type="short" items={["thehenrysnider (at) gmail.com", "LinkedIn", "GitHub"]} />
        <br />
      </div>
    </main>
  );
}

export default Home