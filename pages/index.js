import { useRef, useState } from "react";
import Header from "../components/Header";
import Socials from "../components/Socials";
import WorkCard from "../components/WorkCard";
import { useIsomorphicLayoutEffect } from "../utils";
import { stagger } from "../animations";
import Footer from "../components/Footer";
import Head from "next/head";
import Button from "../components/Button";
import Link from "next/link";
import Cursor from "../components/Cursor";

// Local Data
import data from "../data/portfolio.json";

const getProjectTimestamp = (project) => {
  if (!project.date) return 0;

  const endDate = project.date.split(" – ").pop();
  return endDate === "Present" ? Number.MAX_SAFE_INTEGER : Date.parse(`1 ${endDate}`);
};

export default function Home() {
  // Ref
  const workRef = useRef();
  const aboutRef = useRef();
  const textOne = useRef();
  const textTwo = useRef();
  const textThree = useRef();
  const textFour = useRef();

  const [activeTab, setActiveTab] = useState("all");
  const sortedProjects = [...data.projects].sort(
    (project, compareProject) =>
      getProjectTimestamp(compareProject) - getProjectTimestamp(project)
  );
  const visibleProjects =
    activeTab === "all"
      ? sortedProjects
      : sortedProjects.filter((project) => project.category === activeTab);

  // Handling Scroll
  const handleWorkScroll = () => {
    window.scrollTo({
      top: workRef.current.offsetTop,
      left: 0,
      behavior: "smooth",
    });
  };

  const handleAboutScroll = () => {
    window.scrollTo({
      top: aboutRef.current.offsetTop,
      left: 0,
      behavior: "smooth",
    });
  };

  useIsomorphicLayoutEffect(() => {
    stagger(
      [textOne.current, textTwo.current, textThree.current, textFour.current],
      { y: 40, x: -10, transform: "scale(0.95) skew(10deg)" },
      { y: 0, x: 0, transform: "scale(1)" }
    );
  }, []);

  return (
    <div className={`relative ${data.showCursor && "cursor-none"}`}>
      {data.showCursor && <Cursor />}
      <Head>
        <title>{data.name}</title>
      </Head>

      <div className="gradient-circle"></div>
      <div className="gradient-circle-bottom"></div>

      <div className="container mx-auto mb-10">
        <Header
          handleWorkScroll={handleWorkScroll}
          handleAboutScroll={handleAboutScroll}
        />
        <div className="laptop:mt-20 mt-10">
          <div className="mt-5">
            <h1
              ref={textOne}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl p-1 tablet:p-2 text-bold w-4/5 mob:w-full laptop:w-4/5"
            >
              {data.headerTaglineOne}
            </h1>
            <h1
              ref={textTwo}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl p-1 tablet:p-2 text-bold w-full laptop:w-4/5"
            >
              {data.headerTaglineTwo}
            </h1>
            <h1
              ref={textThree}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl p-1 tablet:p-2 text-bold w-full laptop:w-4/5"
            >
              {data.headerTaglineThree}
            </h1>
            <h1
              ref={textFour}
              className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl p-1 tablet:p-2 text-bold w-full laptop:w-4/5"
            >
              {data.headerTaglineFour}
            </h1>
          </div>

          <Socials className="mt-2 laptop:mt-5" />
        </div>
        <div className="mt-10 laptop:mt-30 p-2 laptop:p-0" ref={workRef}>
          <h1 className="text-2xl text-bold">Work.</h1>
          {/* Tabs UI */}
          <div style={{ display: "flex", gap: "1rem", margin: "1rem 0" }}>
            <button
              onClick={() => setActiveTab("all")}
              style={{
                padding: "0.5rem 1rem",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderBottom: activeTab === "all" ? "2px solid #0070f3" : "none",
                background: "none",
                cursor: "pointer",
                fontWeight: activeTab === "all" ? "bold" : "normal",
              }}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab("frontend")}
              style={{
                padding: "0.5rem 1rem",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderBottom: activeTab === "frontend" ? "2px solid #0070f3" : "none",
                background: "none",
                cursor: "pointer",
                fontWeight: activeTab === "frontend" ? "bold" : "normal",
              }}
            >
              UI/UX/Frontend
            </button>
            <button
              onClick={() => setActiveTab("datascience")}
              style={{
                padding: "0.5rem 1rem",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderBottom: activeTab === "datascience" ? "2px solid #0070f3" : "none",
                background: "none",
                cursor: "pointer",
                fontWeight: activeTab === "datascience" ? "bold" : "normal",
              }}
            >
              Data Science
            </button>
            <button
              onClick={() => setActiveTab("marketing")}
              style={{
                padding: "0.5rem 1rem",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderBottom: activeTab === "marketing" ? "2px solid #0070f3" : "none",
                background: "none",
                cursor: "pointer",
                fontWeight: activeTab === "marketing" ? "bold" : "normal",
              }}
            >
              Content Marketing
            </button>
          </div>
          {/* Tab Content */}
          <div className="mt-5 laptop:mt-10 grid grid-cols-1 tablet:grid-cols-2 gap-4">
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project) => (
                  <WorkCard
                    key={project.id}
                    img={project.imageSrc}
                    name={project.title}
                    date={project.date}
                    description={project.description}
                    tag={project.tag}
                    onClick={() => window.open(project.url)}
                  />
                ))
            ) : (
              <div className="col-span-2 text-center text-gray-500">
                No projects yet.
              </div>
            )}
          </div>
        </div>

        {/*<div className="mt-10 laptop:mt-30 p-2 laptop:p-0">
          <h1 className="tablet:m-10 text-2xl text-bold">Services.</h1>
          <div className="mt-5 tablet:m-10 grid grid-cols-1 laptop:grid-cols-2 gap-6">
            {data.services.map((service, index) => (
              <ServiceCard
                key={index}
                name={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div> /*}

        {/* This button should not go into production */}
        {process.env.NODE_ENV === "development" && (
          <div className="fixed bottom-5 right-5">
            <Link href="/edit">
              <Button type="primary">Edit Data</Button>
            </Link>
          </div>
        )}
        <div className="mt-10 laptop:mt-40 p-2 laptop:p-0" ref={aboutRef}>
          <h1 className="tablet:m-10 text-2xl text-bold">About Me</h1>
          <p className="tablet:m-10 mt-2 text-xl laptop:text-3xl w-full laptop:w-3/5">
            {data.aboutpara}
          </p>
        </div>
        <Footer />
      </div>
    </div>
  );
}
