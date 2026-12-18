import { ReactTyped } from "react-typed";
import '../styles/home.css'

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
            loop={false}
            showCursor={true}
            onComplete={(self) => self.cursor.remove()}
          />
          <span className="centerText-line">
            I'm a Computer Science and Sociology double major at Hobart and William Smith Colleges, with a minor in Spanish and Hispanic Studies.<br /> I'm passionate about software development, community, and the intersection between technology and the lives of individuals. 
          </span>
        </div>
      </main>
    );
}

export default Home