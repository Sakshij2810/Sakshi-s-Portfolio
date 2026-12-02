import { useEffect, useRef, useState } from "react";
import { portraitRows } from "./ascii-portrait";
import { experience, profile, projects, skillGroups } from "./data";
import { projectFeatures } from "./project-features";
import defaultProjectImage from "./assets/projectsInfo/default-project.svg";
import "./index.css";

function SocialIcon({ name }: { name: "mail" | "github" | "linkedin" | "x" }) {
  const paths = {
    mail: (
      <>
        <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
        <path d="m3.5 6 8.5 7 8.5-7" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7s-1.1-.3-3.8 1.4a13 13 0 0 0-6.9 0C5.3.9 4.2 1.2 4.2 1.2a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.1 6.5 6.1 6.8a3.4 3.4 0 0 0-.9 2.7V22" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    x: (
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    ),
  };
  return (
    <svg
      className="size-5 text-[#c9c9c9] md:size-5"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

type PortraitGlyph = {
  char: string;
  x: number;
  y: number;
  originX: number;
  originY: number;
  velocityX: number;
  velocityY: number;
};

function AsciiPortrait() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -10_000, y: -10_000, active: false });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const updateScrollPosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (reduceMotion.matches) {
          wrapper.style.transform = "";
          return;
        }
        const bounds = wrapper.getBoundingClientRect();
        const progress = Math.max(
          -1,
          Math.min(
            1,
            (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) /
              window.innerHeight,
          ),
        );
        wrapper.style.transform = `translate3d(0, ${progress * -28}px, 0)`;
      });
    };
    updateScrollPosition();
    window.addEventListener("scroll", updateScrollPosition, { passive: true });
    window.addEventListener("resize", updateScrollPosition);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollPosition);
      window.removeEventListener("resize", updateScrollPosition);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let glyphs: PortraitGlyph[] = [];
    let fontSize = 8;
    let cellWidth = 5;
    let cellHeight = 9;
    let originX = 0;
    let originY = 0;
    const maxColumns = Math.max(...portraitRows.map((row) => row.length));
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;

      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      fontSize = Math.min(
        width / maxColumns / 0.62,
        height / portraitRows.length / 1.15,
        16,
      );
      cellWidth = fontSize * 0.62;
      cellHeight = fontSize * 1.15;
      const artWidth = maxColumns * cellWidth;
      const artHeight = portraitRows.length * cellHeight;
      originX = (width - artWidth) / 2;
      originY = (height - artHeight) / 2;

      glyphs = [];
      portraitRows.forEach((row, rowIndex) => {
        for (let column = 0; column < row.length; column += 1) {
          const char = row[column]!;
          if (char === " ") continue;
          const x = originX + column * cellWidth;
          const y = originY + rowIndex * cellHeight;
          glyphs.push({
            char,
            x,
            y,
            originX: x,
            originY: y,
            velocityX: 0,
            velocityY: 0,
          });
        }
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.current = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        active: true,
      };
    };
    const onPointerLeave = () => {
      pointer.current.active = false;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.font = `${fontSize}px "SFMono-Regular", Consolas, monospace`;
      context.textAlign = "left";
      context.textBaseline = "top";

      const cursor = pointer.current;
      for (const glyph of glyphs) {
        let forceX = 0;
        let forceY = 0;
        if (cursor.active && !reducedMotion) {
          const dx = glyph.x - cursor.x;
          const dy = glyph.y - cursor.y;
          const distance = Math.hypot(dx, dy);
          const radius = Math.max(70, Math.min(145, width * 0.12));
          if (distance < radius && distance > 0.1) {
            const force =
              (1 - distance / radius) * Math.min(28, fontSize * 2.5);
            forceX = (dx / distance) * force;
            forceY = (dy / distance) * force;
          }
        }

        glyph.velocityX += (forceX + (glyph.originX - glyph.x) * 0.13) * 0.22;
        glyph.velocityY += (forceY + (glyph.originY - glyph.y) * 0.13) * 0.22;
        glyph.velocityX *= 0.72;
        glyph.velocityY *= 0.72;
        glyph.x += glyph.velocityX;
        glyph.y += glyph.velocityY;

        const shimmer =
          0.78 + 0.22 * Math.sin(glyph.originX * 0.012 + glyph.originY * 0.02);
        const shade = Math.floor(208 + shimmer * 47);
        context.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${0.62 + shimmer * 0.35})`;
        context.fillText(glyph.char, glyph.x, glyph.y);
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative aspect-square w-60 max-w-full justify-self-center overflow-visible md:-translate-x-6 md:w-full md:max-w-md md:justify-self-start xl:-translate-x-10"
      role="img"
      aria-label="Interactive ASCII portrait; move the pointer over it to push the characters"
    >
      <canvas
        ref={canvasRef}
        className="block size-full touch-pan-y cursor-crosshair"
        aria-hidden="true"
      />
    </div>
  );
}

export function App() {
  const [activeExperience, setActiveExperience] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectGroup, setActiveProjectGroup] = useState("all");
  const [activeProjectTitle, setActiveProjectTitle] = useState(
    projects[0]!.title,
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const projectSliderRef = useRef<HTMLDivElement>(null);
  const currentExperience = experience[activeExperience]!;
  const filteredProjects = projects.filter(
    (project) =>
      activeProjectGroup === "all" || project.group === activeProjectGroup,
  );
  const currentProject =
    filteredProjects.find((project) => project.title === activeProjectTitle) ??
    filteredProjects[0]!;
  const selectProject = (index: number, scrollToSlider = false) => {
    const project = filteredProjects[index];
    if (!project) return;
    setActiveProjectTitle(project.title);
    if (scrollToSlider) {
      projectSliderRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };
  const currentProjectIndex = Math.max(
    0,
    filteredProjects.findIndex(
      (project) => project.title === currentProject.title,
    ),
  );
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        className="fixed left-2.5 top-2.5 z-50 -translate-y-full bg-white px-3.5 py-2.5 text-black focus:translate-y-0"
        href="#main"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-4 border-b border-[#242424] bg-black/95 px-5 backdrop-blur-md md:min-h-20 md:gap-8 md:px-9 xl:gap-14 xl:px-14 2xl:px-20">
        <a
          className="mr-auto whitespace-nowrap text-base font-extrabold tracking-[-.055em] text-[#e5e5e5] md:mr-0 md:text-lg"
          href="#home"
        >
          Sakshi Jadhav
        </a>
        <button
          className="grid size-9 cursor-pointer place-items-center border border-[#373737] bg-transparent text-lg text-[#ddd] md:hidden"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav
          id="main-nav"
          className={
            menuOpen
              ? "absolute inset-x-0 top-16 z-30 flex flex-col items-stretch gap-0 border-b border-[#303030] bg-[#050505] px-5 pb-4 pt-2 md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-center md:gap-9 md:border-0 md:bg-transparent md:p-0"
              : "hidden md:flex md:flex-1 md:items-center md:justify-center md:gap-9"
          }
          aria-label="Main navigation"
        >
          <a
            className="border-b border-[#222] px-1 py-3 text-sm text-[#aaa] hover:text-white md:border-0 md:p-0"
            href="#home"
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            className="border-b border-[#222] px-1 py-3 text-sm text-[#aaa] hover:text-white md:border-0 md:p-0"
            href="#about"
            onClick={closeMenu}
          >
            About
          </a>
          <a
            className="border-b border-[#222] px-1 py-3 text-sm text-[#aaa] hover:text-white md:border-0 md:p-0"
            href="#experience"
            onClick={closeMenu}
          >
            Experience
          </a>
          <a
            className="border-b border-[#222] px-1 py-3 text-sm text-[#aaa] hover:text-white md:border-0 md:p-0"
            href="#projects"
            onClick={closeMenu}
          >
            Projects
          </a>
          <a
            className="border-b border-[#222] px-1 py-3 text-sm text-[#aaa] hover:text-white md:border-0 md:p-0"
            href="#skills"
            onClick={closeMenu}
          >
            Skills
          </a>
        </nav>
        <a
          className="inline-flex shrink-0 items-center gap-2 border border-[#666] px-3 py-2 font-mono text-xs whitespace-nowrap text-[#ddd] transition-colors hover:bg-[#eee] hover:text-[#050505] md:text-xs"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
        <div
          className="hidden items-center gap-5 md:flex"
          aria-label="Social links"
        >
          <a
            className="grid size-5 place-items-center text-[#c9c9c9] hover:text-white"
            href={`mailto:${profile.email}`}
            aria-label="Email Sakshi"
          >
            <SocialIcon name="mail" />
          </a>
          <a
            className="grid size-5 place-items-center text-[#c9c9c9] hover:text-white"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <SocialIcon name="github" />
          </a>
          <a
            className="grid size-5 place-items-center text-[#c9c9c9] hover:text-white"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <SocialIcon name="linkedin" />
          </a>
          <a
            className="grid size-5 place-items-center text-[#c9c9c9] hover:text-white"
            href={profile.x}
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <SocialIcon name="x" />
          </a>
        </div>
      </header>

      <main id="main" className="md:mx-20">
        <section
          className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-screen-2xl flex-col justify-start px-5 pb-8 pt-6 sm:px-8 md:pb-16 md:pt-16 xl:px-14 2xl:px-20"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="mx-auto mt-0 grid w-full grid-cols-1 items-center gap-3 md:mt-4 md:max-w-7xl md:grid-cols-2 md:gap-12 xl:gap-24">
            <AsciiPortrait />
            <div className="px-1 pb-2.5 md:px-0">
              <p className="mb-2 font-mono text-xs tracking-[.12em] text-[#aaa] md:mb-6 md:text-xs">
                FULL-STACK DEVELOPER
              </p>
              <h1
                className="mb-2 text-4xl font-semibold leading-none tracking-[-.075em] text-[#ececec] sm:text-7xl md:mb-6 md:text-7xl"
                id="hero-title"
              >
                Hey, I’m <span className="text-[#a9a9a9]">Sakshi</span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#aaa] md:text-base md:leading-relaxed">
                I’m a full-stack developer who enjoys making thoughtful digital
                experiences and dependable software. I work across product
                interfaces, real-time systems, and the details that make them
                feel right.
              </p>
              <a
                className="mt-4 inline-flex items-center gap-3 rounded-sm border border-[#999] px-3.5 py-3 text-xs text-[#eee] transition-colors hover:bg-[#eee] hover:text-[#050505] md:mt-8 md:px-4.5 md:py-3 md:text-sm"
                href={`mailto:${profile.email}`}
              >
                <SocialIcon name="mail" /> Say hello
              </a>
            </div>
          </div>
          <div className="absolute bottom-6 left-5 right-5 hidden items-center gap-4 font-mono text-xs tracking-[.13em] text-[#6c6c6c] md:flex sm:left-8 sm:right-8 xl:left-14 xl:right-14 2xl:left-20 2xl:right-20">
            <span>SCROLL TO EXPLORE</span>
            <span className="h-px w-12 bg-[#555]" />
            <span className="ml-auto">01 / 05</span>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-screen-2xl border-t border-[#202020] px-5 pt-24 pb-16 sm:px-8 md:pt-32 md:pb-24 xl:px-14 2xl:px-20"
          id="about"
          aria-labelledby="about-title"
        >
          <SectionHeading number="01" title="about me" id="about-title" />
          <div className="grid gap-6 px-3 md:grid-cols-2 md:gap-16 md:px-5 xl:gap-24">
            <p className="max-w-2xl text-2xl font-medium leading-normal tracking-[-.045em] text-[#e3e3e3] md:text-2xl md:text-3xl md:leading-normal">
              I build software that helps people do meaningful work, with care
              for both the interface and the systems behind it.
            </p>
            <div className="max-w-xl text-xs leading-relaxed text-[#a3a3a3] md:text-sm">
              <p className="mb-4.5">
                My experience spans frontend architecture, backend development,
                API integrations, database-driven applications, and real-time
                communication systems. I enjoy working across the stack,
                understanding system architecture, and translating complex
                requirements into reliable, maintainable solutions.
              </p>
              <p className="mb-4.5">
                Recent projects include an AI Coding Agent, an AI Interview
                Platform, and a Personal AI Memory & Action Assistant. These
                projects help me explore how AI systems can move beyond
                generating responses to executing tasks and interacting with
                real-world tools.
              </p>

              <p className="mb-4.5">
                Alongside building projects, I actively practice Data Structures
                and Algorithms using Java and participate in competitive
                programming on Codeforces, with 240+ problems solved so far.
              </p>

              <p className="mb-4.5">
                I believe strong engineering comes from understanding
                fundamentals, building practical systems, and continuously
                improving through experimentation.
              </p>
              <div className="mt-8 flex items-center gap-6 border-t border-[#292929] pt-4">
                <span className="font-mono text-xs tracking-[.1em] text-[#757575]">
                  BASED IN
                </span>
                <strong className="text-xs font-medium text-[#c6c6c6]">
                  {profile.location}
                </strong>
              </div>
            </div>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 xl:px-14 2xl:px-20 border-b border-[#202020] py-16 md:py-24 md:pt-28 "
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            number="02"
            title="experience"
            id="experience-title"
          />
          <div className="grid min-h-0 gap-6 px-2 md:min-h-80 md:grid-cols-4 md:gap-0 md:px-3 xl:px-7">
            <div
              className="flex flex-row overflow-x-auto border-b border-[#303030] md:flex-col md:overflow-visible md:border-b-0 md:border-r md:border-[#313131]"
              role="tablist"
              aria-label="Experience"
            >
              {experience.map((item, index) => (
                <button
                  key={item.company}
                  id={`experience-tab-${index}`}
                  role="tab"
                  aria-selected={activeExperience === index}
                  aria-controls="experience-panel"
                  tabIndex={activeExperience === index ? 0 : -1}
                  className={
                    activeExperience === index
                      ? "flex shrink-0 cursor-pointer items-center justify-between gap-4 border-b-2 border-[#e6e6e6] px-3.5 py-3 text-left text-[#eee] md:-mr-px md:border-b-0 md:border-r-2 md:px-2 md:py-5"
                      : "flex shrink-0 cursor-pointer items-center justify-between gap-4 border-b-2 border-transparent px-3.5 py-3 text-left text-[#838383] hover:text-[#eee] md:-mr-px md:border-b-0 md:border-r-2 md:px-2 md:py-5 md:hover:border-r-[#e6e6e6]"
                  }
                  onClick={() => setActiveExperience(index)}
                  onKeyDown={(event) => {
                    const next =
                      event.key === "ArrowRight"
                        ? (index + 1) % experience.length
                        : event.key === "ArrowLeft"
                          ? (index - 1 + experience.length) % experience.length
                          : null;
                    if (next !== null) {
                      event.preventDefault();
                      setActiveExperience(next);
                      document
                        .getElementById(`experience-tab-${next}`)
                        ?.focus();
                    }
                  }}
                >
                  <span className="text-xs md:text-sm">{item.company}</span>
                  <span className="whitespace-nowrap font-mono text-xs md:text-xs">
                    {item.period}
                  </span>
                </button>
              ))}
            </div>
            <article
              className="col-span-1 px-0.5 pb-3 pt-1 md:col-span-3 md:pb-6 md:pl-14 md:pr-0 md:pt-1"
              id="experience-panel"
              role="tabpanel"
              aria-labelledby={`experience-tab-${activeExperience}`}
            >
              <div className="flex justify-between gap-8">
                <div>
                  <h3 className="mb-3 text-lg font-medium tracking-[-.04em] text-[#e4e4e4] md:text-2xl">
                    {currentExperience.role}{" "}
                    <span className="text-[#b7b7b7]">
                      @ {currentExperience.company}
                    </span>
                  </h3>
                  <p className="font-mono text-xs tracking-[.04em] text-[#878787] md:text-xs">
                    {currentExperience.period} <span>·</span>{" "}
                    {currentExperience.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#737373]">
                  0{activeExperience + 1}
                </span>
              </div>
              <p className="mb-5 mt-5 text-xs leading-relaxed text-[#b1b1b1] md:mt-8 md:text-sm">
                {currentExperience.summary}
              </p>
              <ul className="m-0 grid list-none gap-3 p-0">
                {currentExperience.details.map((detail) => (
                  <li
                    className="flex items-start gap-3 text-xs leading-relaxed text-[#929292] md:text-xs"
                    key={detail}
                  >
                    <span className="shrink-0 text-[#d8d8d8]">›</span>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-[#868686]">
                {currentExperience.stack.map((item) => (
                  <span
                    className="after:pl-2 after:text-[#4e4e4e] after:content-['/'] last:after:content-none"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 xl:px-14 2xl:px-20 border-b border-[#202020] py-16 md:py-24 md:pt-28 "
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="flex items-center justify-between gap-2 md:gap-8">
            <div className="min-w-0 flex-1">
              <SectionHeading
                number="03"
                title="projects"
                id="projects-title"
              />
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div
              className="mb-2 grid w-full grid-cols-2 gap-2 sm:mb-8 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-3 md:mb-8 md:mr-5"
              role="group"
              aria-label="Filter projects"
            >
              {[
                ["all", "All Projects"],
                ["addcomposites", "Addcomposites oy"],
                ["client-projects", "Client Projects"],
                ["personal", "Personal Projects"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={activeProjectGroup === value}
                  className={
                    activeProjectGroup === value
                      ? "min-h-10 cursor-pointer whitespace-nowrap rounded-xs border border-[#f0f0f0] bg-[#f0f0f0] px-2 text-center text-xs text-[#080808] sm:px-3 md:min-h-12 md:px-5 md:text-xs"
                      : "min-h-10 cursor-pointer whitespace-nowrap rounded-xs border border-[#333] bg-[#171717] px-2 text-center text-xs text-[#aaa] transition-colors hover:border-[#777] hover:text-[#f4f4f4] sm:px-3 md:min-h-12 md:px-5 md:text-xs"
                  }
                  onClick={() => {
                    setActiveProjectGroup(value!);
                    const first = projects.find(
                      (project) => value === "all" || project.group === value,
                    );
                    if (first) setActiveProjectTitle(first.title);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              className="mb-4 inline-flex self-end items-center justify-center gap-1 whitespace-nowrap text-xs text-[#aaa] hover:text-white sm:mb-8 sm:self-center sm:gap-3 md:text-xs"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              View More Projects <span>→</span>
            </a>
          </div>

          <div
            ref={projectSliderRef}
            className="scroll-mt-24 overflow-hidden rounded-md border border-[#272727] bg-[#101010]"
            aria-live="polite"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="order-2 flex flex-col p-5 sm:p-7 lg:order-1 lg:p-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-[.12em] text-[#888]">
                  {currentProject.category}
                </p>
                <h3 className="mb-3 text-3xl md:text-4xl font-medium leading-tight tracking-[-.055em] text-[#eee]">
                  {currentProject.title}
                </h3>
                <p className="mb-6 max-w-2xl text-sm leading-relaxed text-[#aaa]">
                  {currentProject.description}
                </p>

                <div>
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[.12em] text-[#777]">
                    Highlights
                  </h4>
                  <ul className="m-0 grid list-none gap-x-5 gap-y-2 p-0 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {(projectFeatures[currentProject.title] ?? []).map(
                      (feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-normal text-[#c2c2c2]"
                        >
                          <span
                            className="mt-0.5 text-[#777]"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          {feature}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <div className="mt-auto border-t border-[#282828] pt-5 sm:mt-7">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[.12em] text-[#777]">
                    Built with
                  </h4>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {currentProject.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-[#333] px-2 py-1 font-mono text-xs text-[#aaa]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative order-1 min-h-72 overflow-hidden bg-[#111] sm:min-h-96 lg:order-2 lg:min-h-96">
                <img
                  className="absolute inset-0 size-full object-contain object-center"
                  src={currentProject.image ?? defaultProjectImage}
                  alt={`${currentProject.title} project preview`}
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-5 z-10 font-mono text-xs tracking-[.1em] text-white">
                  {String(currentProjectIndex + 1).padStart(2, "0")} <i>/</i>{" "}
                  {String(filteredProjects.length).padStart(2, "0")}
                </span>
                <button
                  className="absolute left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/40 text-lg text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black md:left-5 md:size-12 md:text-xl"
                  type="button"
                  aria-label="Previous project"
                  onClick={() =>
                    selectProject(
                      (currentProjectIndex - 1 + filteredProjects.length) %
                        filteredProjects.length,
                    )
                  }
                >
                  ←
                </button>
                <button
                  className="absolute right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/40 text-lg text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black md:right-5 md:size-12 md:text-xl"
                  type="button"
                  aria-label="Next project"
                  onClick={() =>
                    selectProject(
                      (currentProjectIndex + 1) % filteredProjects.length,
                    )
                  }
                >
                  →
                </button>
                <div className="absolute bottom-5 right-5 z-10 flex flex-wrap justify-end gap-2 sm:bottom-7 sm:right-7">
                  {currentProject.href && (
                    <a
                      className="rounded-full border border-white/50 bg-black/55 px-4 py-2.5 font-mono text-xs uppercase tracking-[.1em] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
                      href={currentProject.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {currentProject.githubHref && (
                    <a
                      className="rounded-full border border-white/50 bg-black/55 px-4 py-2.5 font-mono text-xs uppercase tracking-[.1em] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
                      href={currentProject.githubHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <button
                    className="cursor-pointer rounded-full border border-white/50 bg-black/55 px-4 py-2.5 font-mono text-xs uppercase tracking-[.1em] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                  >
                    Demo <span aria-hidden="true">⤢</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          {previewOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5"
              role="dialog"
              aria-modal="true"
              aria-label={`${currentProject.title} demo preview`}
              onKeyDown={(event) => {
                if (event.key === "Escape") setPreviewOpen(false);
              }}
            >
              <button
                className="absolute right-5 top-5 z-10 cursor-pointer rounded-full border border-white/50 bg-black px-4 py-2 font-mono text-xs text-white hover:bg-white hover:text-black"
                type="button"
                autoFocus
                onClick={() => setPreviewOpen(false)}
                aria-label="Close demo preview"
              >
                Close ×
              </button>
              <img
                className="max-h-screen max-w-screen-2xl object-contain"
                src={currentProject.image ?? defaultProjectImage}
                alt={`${currentProject.title} full demo preview`}
              />
            </div>
          )}
          <div
            className="flex flex-wrap justify-start gap-2 py-5 pb-8 md:justify-center"
            role="group"
            aria-label="Choose featured project"
          >
            {filteredProjects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                aria-label={`Show ${project.title}`}
                aria-pressed={project.title === currentProject.title}
                className={
                  project.title === currentProject.title
                    ? "h-1 w-8 cursor-pointer border-0 bg-[#eee] p-0"
                    : "h-1 w-4.5 cursor-pointer border-0 bg-[#555] p-0"
                }
                onClick={() => selectProject(index)}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-2 md:px-5">
            {filteredProjects.map((project, index) => (
              <button
                className={
                  project.title === currentProject.title
                    ? "relative flex min-h-28 cursor-pointer flex-col items-start gap-2 border border-[#777] bg-[#151515] p-3 text-left text-[#ddd] transition-colors md:min-h-32 md:p-4"
                    : "relative flex min-h-28 cursor-pointer flex-col items-start gap-2 border border-[#252525] bg-[#0d0d0d] p-3 text-left text-[#ddd] transition-colors hover:border-[#777] hover:bg-[#151515] md:min-h-32 md:p-4"
                }
                type="button"
                key={project.title}
                onClick={() => selectProject(index, true)}
                aria-pressed={project.title === currentProject.title}
              >
                <span className="font-mono text-xs tracking-[.05em] text-[#777]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="max-w-full pr-5 text-xs font-semibold leading-snug text-[#e4e4e4]">
                  {project.title}
                </span>
                <span className=" text-xs tracking-[.05em] text-[#777]">
                  {project.description}
                </span>

                <span className="flex flex-wrap gap-1">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] text-[#777] whitespace-nowrap"
                    >
                      {s}
                      <span className="text-[#444]"> / </span>
                    </span>
                  ))}
                </span>

                <span
                  className="absolute right-4 top-3.5 text-sm text-[#888]"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 xl:px-14 2xl:px-20 border-b border-[#202020] py-16 md:py-24 md:pt-28 "
          id="skills"
          aria-labelledby="skills-title"
        >
          <SectionHeading
            number="04"
            title="skills & tools"
            id="skills-title"
          />
          <div className="grid grid-cols-1 gap-5 px-3 md:grid-cols-2 md:gap-10 md:px-5 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                className="border-t border-[#343434] pt-3 md:pt-4"
                key={group.label}
              >
                <h3 className="mb-2 text-xs font-medium text-[#bdbdbd] md:mb-4.5 md:text-sm">
                  {group.label}
                </h3>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      className="flex min-w-0 items-center gap-2 text-xs leading-snug text-[#aaa]"
                      key={item}
                    >
                      {skillLogo(item) ? (
                        <>
                          <img
                            className="size-6 shrink-0 object-contain grayscale opacity-90"
                            src={`https://cdn.simpleicons.org/${skillLogo(item)}/e4e4e4`}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.hidden = true;
                              const fallback = event.currentTarget
                                .nextElementSibling as HTMLElement | null;
                              if (fallback) fallback.hidden = false;
                            }}
                          />
                          <span
                            className="hidden size-6 shrink-0 place-items-center rounded-sm border border-[#424242] bg-[#121212] font-mono text-xs tracking-[-.06em] text-[#ddd]"
                            aria-hidden="true"
                            hidden
                          >
                            {skillMark(item)}
                          </span>
                        </>
                      ) : (
                        <span
                          className="grid size-6 shrink-0 place-items-center rounded-sm border border-[#424242] bg-[#121212] font-mono text-xs tracking-[-.06em] text-[#ddd]"
                          aria-hidden="true"
                        >
                          {skillMark(item)}
                        </span>
                      )}
                      <span className="min-w-0">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mx-auto flex w-full max-w-screen-2xl px-5 sm:px-8 xl:px-14 2xl:px-20 flex-col justify-between gap-14 border-b border-[#202020] py-18 md:flex-row md:items-end md:py-28 md:pt-28 "
          id="contact"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="mb-6 font-mono text-xs tracking-[.13em] text-[#858585]">
              05 / CONTACT
            </p>
            <h2
              className="text-5xl font-medium leading-tight tracking-[-.07em] text-[#e8e8e8] md:text-6xl xl:text-7xl"
              id="contact-title"
            >
              Want to make
              <br />
              something <span className="text-[#929292]">good?</span>
            </h2>
            <a
              className="mt-6 inline-flex items-center gap-3 font-mono text-xs text-[#c7c7c7] hover:text-white"
              href={`mailto:${profile.email}`}
            >
              {profile.email} <span>↗</span>
            </a>
          </div>
          <div className="mt-9 max-w-xs pb-1.5 md:mt-0">
            <p className="mb-4 text-xs leading-relaxed text-[#a1a1a1] md:text-sm">
              I’m always glad to hear about thoughtful teams, interesting
              problems, and good ideas.
            </p>
            <a
              className="mt-2 block font-mono text-xs text-[#878787] hover:text-white"
              href="tel:+918767552325"
            >
              {profile.phone}
            </a>
            <span className="mt-2 block font-mono text-xs text-[#878787]">
              {profile.location}
            </span>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex min-h-18 w-full max-w-screen-2xl px-5 sm:px-8 xl:px-14 2xl:px-20 items-center justify-between border-t border-[#242424] md:min-h-20 ">
        <a
          className="whitespace-nowrap text-base font-extrabold tracking-[-.055em] text-[#e5e5e5] md:text-lg"
          href="#home"
        >
          Sakshi Jadhav
        </a>
        <span className="font-mono text-xs tracking-[.1em] text-[#727272] md:text-xs">
          © {new Date().getFullYear()} · BUILT WITH CARE
        </span>
        <a
          className="font-mono text-xs tracking-[.1em] text-[#727272] hover:text-[#eee] md:text-xs"
          href="#home"
        >
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}

function skillMark(skill: string) {
  const marks: Record<string, string> = {
    "React.js": "◌",
    TypeScript: "TS",
    JavaScript: "JS",
    "Redux Toolkit": "R",
    "Tailwind CSS": "T",
    HTML5: "5",
    CSS3: "3",
    "Node.js": "N",
    "Express.js": "Ex",
    "REST APIs": "API",
    "Socket.IO": "◉",
    MongoDB: "M",
    PostgreSQL: "P",
    Redis: "R",
    Docker: "▣",
    "LLM APIs": "AI",
    "AI Agents": "✳",
    "Agentic Workflows": "↗",
    LangGraph: "L",
    LangChain: "LC",
    "Tool Calling": "⌘",
    "Prompt Engineering": "✎",
    Git: "⑂",
    GitHub: "GH",
    Jira: "J",
    Firebase: "F",
    Odoo: "O",
    Webflow: "W",
    WordPress: "WP",
    Vite: "V",
    "Three.js": "3D",
    GSAP: "G",
    "Framer Motion": "FM",
    WebGL: "GL",
    "OAuth 2.0": "ID",
    "Passport.js": "P",
    JWT: "JWT",
    "Drizzle ORM": "D",
    SQL: "SQL",
    "Google APIs": "G",
    ReactFlow: "RF",
    Python: "Py",
    Java: "J",
    Razorpay: "RZ",
    "Chart.js": "CH",
    "Redux Thunk": "RT",
    "React Router": "RR",
    Formik: "F",
    Yup: "Y",
    "Locomotive Scroll": "LS",
  };
  return marks[skill] ?? skill.slice(0, 2).toUpperCase();
}

function skillLogo(skill: string): string | undefined {
  const logos: Record<string, string> = {
    "React.js": "react",
    TypeScript: "typescript",
    JavaScript: "javascript",
    "Redux Toolkit": "redux",
    "Tailwind CSS": "tailwindcss",
    HTML5: "html5",
    CSS3: "css3",
    Vite: "vite",
    "Three.js": "threedotjs",
    GSAP: "greensock",
    "Framer Motion": "framer",
    WebGL: "webgl",
    "Node.js": "nodedotjs",
    "Express.js": "express",
    "Socket.IO": "socketdotio",
    MongoDB: "mongodb",
    PostgreSQL: "postgresql",
    Redis: "redis",
    Docker: "docker",
    LangGraph: "langgraph",
    LangChain: "langchain",
    Git: "git",
    GitHub: "github",
    Jira: "jira",
    Firebase: "firebase",
    Odoo: "odoo",
    Webflow: "webflow",
    WordPress: "wordpress",
    "Google APIs": "google",
    Python: "python",
    Java: "openjdk",
    Razorpay: "razorpay",
    "Chart.js": "chartdotjs",
    "React Router": "reactrouter",
    Formik: "formik",
  };
  return logos[skill];
}

function SectionHeading({
  number,
  title,
  id,
}: {
  number: string;
  title: string;
  id: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3.5 md:mb-4 md:gap-6">
      <h2
        className="flex-none text-4xl font-semibold leading-tight tracking-[-.07em] text-[#e2e2e2] md:text-5xl"
        id={id}
      >
        <span className="mr-2 font-normal text-[#8f8f8f]">/</span> {title}
      </h2>
      <span
        className="h-px w-auto flex-1 bg-[#303030] md:w-96 md:flex-none"
        aria-hidden="true"
      />
      <span className="ml-auto whitespace-nowrap font-mono text-xs tracking-[.1em] text-[#6e6e6e] md:text-xs">
        {number} / 05
      </span>
    </div>
  );
}

export default App;
