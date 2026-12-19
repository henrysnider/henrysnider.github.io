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
          I'm a Computer Science and Sociology double major, with a minor in Spanish and Hispanic Studies.<br/><br/> I'm passionate about software development, community, and the intersection between technology and the lives of individuals.
        </span>

        <Category name="ACADEMICS" items={["sociology", "computerscience"]} />
        <Category name="ACADEMICS" items={["sociology", "computerscience"]} />
      </div>
    </main>
  );
}

export default Home