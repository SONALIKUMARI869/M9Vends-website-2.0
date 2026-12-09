
import SceneStack from "../components/common/SceneStack";
import Navbar from "../components/common/Navbar";
import Hero from "../components/home/Hero";
import ProjectsPreview from "../components/home/ProjectsPreview";
import Solutions from "../components/home/Solutions";
import WhyM9Vends from "../components/home/WhyM9Vends";
import Collaboration from "../components/home/Collaboration";
import FinalCTA from "../components/home/FinalCTA";

export default function Home() {
  return (
    <SceneStack>
      {/* 01 — Header + Full Screen Hero */}
      <div className="m9-scroll-slice m9-scroll-slice--hero relative">
        <Navbar overlay />
        <Hero />
      </div>

      {/* 02 — Product Showcase */}
      <div className="m9-scroll-slice">
        <ProjectsPreview />
      </div>

      {/* 03 — Technology & Engineering */}
      <div className="m9-scroll-slice">
        <Solutions />
      </div>

      {/* 04 — How It Works */}
      <div className="m9-scroll-slice">
        <WhyM9Vends />
      </div>

      {/* 05 — Trust & Credibility */}
      <div className="m9-scroll-slice">
        <Collaboration />
      </div>

      {/* 06 — Final CTA */}
      <div className="m9-scroll-slice m9-scroll-slice--last">
        <FinalCTA />
      </div>
    </SceneStack>
  );
}
