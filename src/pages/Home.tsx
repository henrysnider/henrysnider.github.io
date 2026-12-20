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
          I'm passionate about software development, community, and the intersection between technology and the lives of individuals.
        </span>

        <Category name="Academics" type="long" items={["sociology", "computerscience", "spanish"]} />
        <Category name="Key Extracurriculars" type="long" items={["debate", "lifting", "ca"]} />
        <Category name="Interests" type="short" items={["Reading", "Language", "Cooking", "Technical Theater"]} />
        <br />
        <Category name="Contact" type="short" items={["Email", "LinkedIn", "GitHub"]} />
        <br />
      </div>
    </main>
  );
}

export default Home