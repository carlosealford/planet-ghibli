import { beforeEach, describe, expect, it } from "vitest";

import { FilmController, FilmModel, FilmView } from "../src/film";

const film = {
  title: "Spirited Away",
  original_title: "千と千尋の神隠し",
  original_title_romanised: "Sen to Chihiro no Kamikakushi",
  movie_banner: "spirited-away-banner.jpg",
  description: "A young girl enters a world ruled by gods and spirits.",
  director: "Hayao Miyazaki",
  producer: "Toshio Suzuki",
  release_date: "2001",
  running_time: "125",
};

function createFilmFixture(): void {
  document.body.innerHTML = `
    <div id="FilmPeople"></div>
    <div id="FilmVehicles"></div>
    <div id="FilmLocations"></div>
    <div id="FilmHeroTitle"></div>
    <div id="FilmHeroBanner"></div>
    <div id="LeafletDesc"></div>
    <ul>
      <li id="FilmReleaseDate"></li>
      <li id="FilmRunningTime"></li>
      <li id="FilmDirector"></li>
      <li id="FilmProducer"></li>
    </ul>
  `;
}

describe("FilmModel", () => {
  it("stores film identity and related data", () => {
    const model = new FilmModel();
    const people = [
      {
        name: "Chihiro",
        age: "10",
        gender: "Female",
        eye_color: "Brown",
        hair_color: "Brown",
        species: "Human",
      },
    ];

    model.id = "film-1";
    model.film = film;
    model.people = people;

    expect(model.baseURL).toBe("https://ghibliapi.vercel.app/");
    expect(model.id).toBe("film-1");
    expect(model.film).toEqual(film);
    expect(model.people).toEqual(people);
    expect(model.vehicles).toEqual([]);
    expect(model.locations).toEqual([]);
  });
});

describe("FilmView", () => {
  beforeEach(() => {
    createFilmFixture();
  });

  it("creates four skeleton cards for an extras section", () => {
    const view = new FilmView();

    const skeleton = view.createSkeletonClass();

    expect(skeleton.className).toBe("film-extras__body");
    expect(skeleton.querySelectorAll("article.skeleton")).toHaveLength(4);
  });

  it("renders loading skeletons for the film page", () => {
    const view = new FilmView();

    view.renderSkeleton();

    expect(document.querySelector(".skeleton__title")).not.toBeNull();
    expect(document.querySelector(".skeleton__banner")).not.toBeNull();
    expect(document.querySelector(".skeleton__description")).not.toBeNull();
    expect(document.querySelectorAll("#FilmPeople article.skeleton")).toHaveLength(4);
    expect(document.querySelectorAll("#FilmVehicles article.skeleton")).toHaveLength(4);
    expect(document.querySelectorAll("#FilmLocations article.skeleton")).toHaveLength(4);
  });

  it("renders film details and replaces their loading placeholders", () => {
    const view = new FilmView();
    view.renderSkeleton();

    view.render({ status: "ok", film });

    expect(document.querySelector("#FilmHeroTitle h1")?.textContent).toContain(
      "Spirited Away",
    );
    expect(document.querySelector("#FilmHeroBanner img")).toHaveProperty(
      "alt",
      "poster of the film Spirited Away",
    );
    expect(document.querySelector("#LeafletDesc p")?.textContent).toBe(
      film.description,
    );
    expect(document.getElementById("FilmReleaseDate")?.textContent).toBe("2001");
    expect(document.getElementById("FilmRunningTime")?.textContent).toBe("125");
    expect(document.getElementById("FilmDirector")?.textContent).toBe(
      "Hayao Miyazaki",
    );
    expect(document.querySelectorAll(".skeleton__title")).toHaveLength(0);
  });

  it("renders people, vehicles, and locations cards", () => {
    const view = new FilmView();

    view.renderFilmExtras({
      status: "ok",
      missing: [],
      extras: {
        people: [
          {
            name: "Chihiro",
            age: "10",
            gender: "Female",
            eye_color: "Brown",
            hair_color: "Brown",
            species: "Human",
          },
        ],
        vehicles: [
          {
            name: "Train",
            description: "A train across the flooded fields.",
            vehicle_class: "Rail",
            length: "unknown",
            pilot: "No-Face",
          },
        ],
        locations: [
          {
            name: "Bathhouse",
            climate: "Temperate",
            terrain: "Urban",
            surface_water: "Unknown",
            residents: ["Chihiro"],
          },
        ],
      },
    });

    expect(document.querySelector("#FilmPeople h3")?.textContent).toBe("Chihiro");
    expect(document.querySelector("#FilmVehicles h3")?.textContent).toBe("Train");
    expect(document.querySelector("#FilmLocations h3")?.textContent).toBe(
      "Bathhouse",
    );
    expect(document.querySelector("#FilmVehicles")?.textContent).toContain(
      "No-Face",
    );
  });

  it("renders a no-data message for empty extras", () => {
    const view = new FilmView();

    view.renderFilmExtras({
      status: "ok",
      missing: [],
      extras: { people: [], vehicles: [], locations: [] },
    });

    expect(document.querySelector("#FilmPeople")?.textContent).toContain(
      "No data for People",
    );
    expect(document.querySelector("#FilmVehicles")?.textContent).toContain(
      "No data for Vehicles",
    );
    expect(document.querySelector("#FilmLocations")?.textContent).toContain(
      "No data for Locations",
    );
  });
});

describe("FilmController", () => {
  it("reads the film id from the query string", () => {
    window.history.replaceState({}, "", "/film.html?id=film-123");

    expect(FilmController.getFilmID()).toBe("film-123");
  });
});
