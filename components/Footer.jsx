export default function Footer() {
  return (
    <>
<footer>
  <div className="cols">
    <div><h4>Sitemap</h4><a href="#top" data-go="#top">Home</a><a href="#about" data-go="#about">About</a><a href="#projects" data-go="#projects">Projects</a><a href="#skills" data-go="#skills">Skills</a></div>
    <div><h4>Follow me</h4><a href="https://github.com/sahildharmameher812-ux" target="_blank" rel="noopener">Github</a><a href="https://www.linkedin.com/in/sahil-dharmameher-628b99369/" target="_blank" rel="noopener">LinkedIn</a><a href="https://x.com/sahildevx123" target="_blank" rel="noopener">X (Twitter)</a></div>
    <div><h4>Work with me:</h4><a className="mail" href="mailto:sahildharmameher817@gmail.com">sahildharmameher817@gmail.com</a></div>
  </div>
  <div className="meta">
    <div>Based in Mumbai, India<br />Current time: <span id="clk">--:--</span></div>
    <div>Availability<br />Open to opportunities</div>
    <div>© 2026 Sahil Dharmameher<br />All rights reserved</div>
  </div>
  <div className="giant">SAHIL</div>
  <button className="up" aria-label="Back to top" data-go="#top">↑</button>
</footer>
    </>
  );
}
