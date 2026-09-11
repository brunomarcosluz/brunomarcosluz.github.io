import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import App from "./App";

describe("App", () => {
  afterEach(cleanup);

  it("links the hero portrait to WhatsApp with a prefilled budget message", () => {
    render(<App />);

    expect(screen.getByLabelText("Solicitar orçamento pelo WhatsApp")).toHaveAttribute(
      "href",
      `https://wa.me/5519996234059?text=${encodeURIComponent(
        "Olá, Bruno! Vim pelo site e gostaria de solicitar um orçamento",
      )}`,
    );
  });

  it("renders the about section with the updated positioning copy", () => {
    render(<App />);

    expect(
      screen
        .getAllByRole("link", { name: "Sobre" })
        .some((link) => link.getAttribute("href") === "#sobre"),
    ).toBe(true);

    expect(screen.getAllByRole("heading", { level: 2, name: "Sobre mim" }).length).toBeGreaterThan(0);
    expect(screen.queryAllByText("Sobre", { selector: "p" })).toHaveLength(0);

    expect(
      screen.getAllByText(
        /Muitas empresas possuem sites que funcionam apenas como 'cartões de visita' caros e ineficientes\./,
      ).length,
    ).toBeGreaterThan(0);
  });

  it("renders the hero proof stats", () => {
    render(<App />);

    expect(document.body.textContent).toContain("6+ anos");
    expect(document.body.textContent).toContain("clientes usam o Tô de Trança");
  });

  it("links each pricing tier to WhatsApp with the tier name prefilled", () => {
    render(<App />);

    const tierLinks = screen.getAllByRole("link", { name: "Quero este" });
    expect(tierLinks).toHaveLength(4);
    expect(tierLinks[3]).toHaveAttribute(
      "href",
      `https://wa.me/5519996234059?text=${encodeURIComponent(
        "Olá, Bruno! Vim pelo site e quero um orçamento de: Site institucional",
      )}`,
    );
  });

  it("points footer social links to real profiles", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/brunomarcosluz",
    );
  });
});
