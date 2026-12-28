import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HomeModel, HomeView } from "../src/index";

const films = [
  {
    id: "film-1",
    title: "My Neighbour Totoro",
    image: "totoro.jpg",
  },
  {
    id: "film-2",
    title: "Spirited Away",
    image: "spirited-away.jpg",
  },
];

describe("HomeModel", () => {
  it("stores and returns the film list", () => {
    const model = new HomeModel();

    model.films = films;

    expect(model.films).toEqual(films);
    expect(model.baseURL).toBe("https://ghibliapi.vercel.app/");
  });
});

describe("HomeView", () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="filmsBody"></div>';
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("renders five loading skeletons", () => {
    const view = new HomeView();

    view.renderSkeleton();

    expect(document.querySelectorAll(".films-list__skeleton")).toHaveLength(5);
    expect(document.querySelector(".films-list")).not.toBeNull();
  });

  it("renders film cards and their accessible image attributes", () => {
    const view = new HomeView();

    view.renderView({ status: "ok", films });

    const cards = document.querySelectorAll(".films-list__item");
    expect(cards).toHaveLength(2);
    expect(cards[0]?.getAttribute("data-filmid")).toBe("film-1");
    expect(cards[0]?.querySelector("img")?.getAttribute("alt")).toBe(
      "My Neighbour Totoro",
    );
    expect(cards[1]?.querySelector("img")?.getAttribute("src")).toBe(
      "spirited-away.jpg",
    );
  });

  it("renders an error message when film data is unavailable", () => {
    const view = new HomeView();

    view.renderView({ status: "error", films: [] });

    expect(document.getElementById("filmsBody")?.textContent).toContain(
      "Unable to get Films data -_-",
    );
  });

  it("passes the selected film id to the click handler", () => {
    const view = new HomeView();
    const handler = vi.fn();

    view.renderView({ status: "ok", films });
    view.bindLoadFilmPage(handler);
    document.querySelector("img")?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );

    expect(handler).toHaveBeenCalledWith("film-1");
  });
});
