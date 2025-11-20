import React from "react";
import Tooltip from "./components/Tooltip.js";
import Accordion from "./components/Accordion.js";
import Carousel from "./components/Carousel.js";
import Header from "./components/Header.js";
import "./App.css";
import Footer from "./components/Footer.js"
import Stats from "./components/Stats.js"

function App() {
  return (
    
    <div className=" w-100flex flex-col min-h-screen">
      <Header
        fontFamily="'Open Sans', cursive"
      />
      <main className="flex-grow p-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <Tooltip content={<h3>The best theater</h3>}>
            <img
              src="/images/AMC.jpg"
              alt="AMC Theaters"
              className="w-120 h-auto shadow-2xl rounded-lg mt-8"
            />
          </Tooltip>
          <section className="md:w-1/3">
            <h2 className="text-2xl font-semibold mb-4">About My Hobby</h2>
            {accordionData.map((item, index) => (
              <Accordion
                key={index}
                title={item.title}
                content={item.content}
              />
            ))}
          </section>
          <section className="md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4"> Favorite Movies</h2>
            <Carousel items={carouselData} />
          </section>
          </div>
          <section className="md:w-3/3 text-center">
          <h2 className="text-2xl font-semibold mb-4"> My Stats</h2>
          <Stats />

          </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;


const accordionData = [
  {
    title: "Started watching when",
    content:
      "I started watching movies when I was young but really fell in love with them the past few years.",
  },
  {
    title: "Genre",
    content:
      "My favorite genre of movie is Horror because I love the thrill and suspense I get when watching but I do love all movies",
  },
  {
    title: "How often I go",
    content: "I go a few times a month because I have a subscription to AMC which is my favorite theater",
  },
];

const carouselData = [
  {
    image: "./images/Interstellar.jpg",
    title: "Interstellar",
    description: "Sci-fi",
  },
  {
    image: "./images/spiderverse.jpg",
    title: "Across the Spiderverse",
    description: "Comic Book",
  },
  {
    image: "./images/smile2.jpg",
    title: "Smile 2",
    description: "Horror",
  },
  {
    image: "./images/dawn.jpg",
    title: "Dawn of the planet of the apes",
    description: "Action/Thriler",
  },
  {
    image: "./images/monstersinc.jpg",
    title: "Monters Inc",
    description: "Cartoon",
  },
];
