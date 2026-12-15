import React from "react";
import "../index.css";
import Box from "./ui/box";
import { links } from "./ui/Links";

//image
import Project1Webp from "../assets/project-1.webp";
import Project1Avif from "../assets/project-1.avif";
import Project2Webp from "../assets/project-2.webp";
import Project2Avif from "../assets/project-2.avif";
import Project3Webp from "../assets/project-3.webp";
import Project3Avif from "../assets/project-3.avif";
import Project5Webp from "../assets/project-5.webp";
import Project5Avif from "../assets/project-5.avif";

function Project() {
  return (
    <section id="projects">
      <div className="flex flex-col justify-center pt-20 items-center">
        <h1 className="text-amber-50 font-semibold text-2xl">
          Most recent works <span className="text-[var(--color-main)]">.</span>
        </h1>
        <div className="mt-4  w-16 h-[2px] rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

        <div className="flex flex-wrap justify-center p-2 items-center gap-10 sm:gap-5 mt-10">
          <Box
            img={Project2Webp}
            imgWebp={Project2Webp}
            imgAvif={Project2Avif}
            title="Weather App"
            description="Get real-time weather data, forecasts, and location-based weather information."
            link={links.weatherApp}
            github={links.weatherAppGithub}
            react={true}
            type={true}
            reactQuery={true}
            docker={true}
          />
          <Box
            img={Project5Webp}
            imgWebp={Project5Webp}
            imgAvif={Project5Avif}
            title="SkictyNote"
            description="A simple and lightweight AI React.js Notes App that lets you create, view, edit, and delete notes"
            link={links.skictyNote}
            github={links.skictyNoteGithub}
            react={true}
            javascript={true}
            tailwindcss={true}
          />
          <Box
            img={Project3Webp}
            imgWebp={Project3Webp}
            imgAvif={Project3Avif}
            title="Zora Ai - Chatbot"
            description="A modern, customizable React chatbot with real-time messaging and a responsive UI."
            bondText=""
            link={links.zora}
            github={links.zoraGithub}
            react={true}
            javascript={true}
            tailwindcss={true}
          />
          <Box
            img={Project1Webp}
            imgWebp={Project1Webp}
            imgAvif={Project1Avif}
            title="Car Website"
            description="Elecar is a simple car website template built with HTML, Tailwind Css, and JavaScript and it is Responsive design."
            github={links.elecarGithub}
            link={links.elecar}
            html={true}
            css={true}
            javascript={true}
            tailwindcss={true}
          />
        </div>
      </div>
    </section>
  );
}

export default Project;
