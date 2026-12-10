export default function Header() {
  return (
    <>
<header>
  <a className="logo" href="#top" data-go="#top">SAHIL</a>
  <div className="nav"><a className="pill" href="#contact" data-go="#contact">GET IN TOUCH</a><button className="pill dk" id="mb">MENU</button></div>
</header>
<nav id="menu" aria-label="Menu">
  <button id="mc">✕ Close</button>
  <a href="#top" data-go="#top">Home</a><a href="#about" data-go="#about">About</a><a href="#projects" data-go="#projects">Projects</a><a href="#skills" data-go="#skills">Skills</a><a href="#experience" data-go="#experience">Experience</a><a href="#contact" data-go="#contact">Contact</a>
</nav>
    </>
  );
}
