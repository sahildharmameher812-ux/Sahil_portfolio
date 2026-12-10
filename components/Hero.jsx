export default function Hero() {
  return (
    <>
<div className="hero">
  <div className="hero-top">
    <h1>Sahil Dharmameher<b>AI & ML Engineer</b></h1>
    <div className="side">
      <p>I build agentic AI systems, machine learning models and full-stack apps that solve real problems.</p>
      <div><a className="pill dk" href="#projects" data-go="#projects">VIEW PROJECTS</a><a className="pill" href="#contact" data-go="#contact">CONTACT ME</a></div>
    </div>
  </div>
  <div className="stage" id="stage">
    <canvas id="gl"></canvas>
    <div id="fb"><div className="orb o1"></div><div className="orb o2"></div></div>
    <div className="tiles" id="tiles"></div>
  </div>
  <div className="sd"><span>Scroll Down</span><span>Scroll Down</span><span>Scroll Down</span></div>
</div>
    </>
  );
}
