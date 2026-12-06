import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import OhClassification from "./OhClassification";
import OrthostaticPotsScreening from "./OrthostaticPotsScreening";
import {
  OH_BP_PATTERNS,
  OH_BP_PATTERNS_CLOSE,
  OH_BP_PATTERNS_INTRO,
  OH_CLARIFICATIONS,
  OH_CLASSIFICATION_ROWS,
  OH_FIGURES,
  OH_MSA_PD_INTRO,
  OH_MSA_PD_ROWS,
  OH_NEUROGENIC_INTRO,
  OH_NEUROGENIC_RATIO,
  OH_PEARLS,
  OH_REFERENCE,
  OH_TITLE,
  OH_UNAWARENESS_CLUES,
  OH_UNAWARENESS_INTRO,
  OH_UNAWARENESS_SIGNIFICANCE,
} from "@/data/oh-classification";

describe("OhClassification", () => {
  it("renders verbatim key text from the OH reference", () => {
    render(<OhClassification />);

    expect(screen.getByText(OH_TITLE)).toBeInTheDocument();
    expect(screen.getByText(OH_CLASSIFICATION_ROWS[0].criteria)).toBeInTheDocument();
    expect(
      screen.getByText("OH with supine hypertension [Supine Hypertension–Orthostatic Hypotension (SH–OH)]")
    ).toBeInTheDocument();
    expect(screen.getByText(OH_BP_PATTERNS_INTRO)).toBeInTheDocument();
    expect(screen.getByText(OH_BP_PATTERNS_CLOSE)).toBeInTheDocument();
    expect(screen.getByText(OH_UNAWARENESS_INTRO)).toBeInTheDocument();
    expect(screen.getByText(OH_UNAWARENESS_CLUES, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(OH_UNAWARENESS_SIGNIFICANCE, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(OH_MSA_PD_INTRO)).toBeInTheDocument();
    expect(screen.getByText("Cardiac ¹²³I-MIBG uptake")).toBeInTheDocument();
    expect(screen.getByText("Cardiac ¹⁸F-fluorodopamine PET")).toBeInTheDocument();
    expect(screen.getByText("Glial cytoplasmic inclusions (Papp–Lantos bodies)")).toBeInTheDocument();
    expect(screen.getByText(OH_NEUROGENIC_INTRO)).toBeInTheDocument();
    expect(screen.getByText(OH_NEUROGENIC_RATIO)).toBeInTheDocument();
    for (const pearl of OH_PEARLS) {
      expect(screen.getByText(pearl)).toBeInTheDocument();
    }
    expect(screen.getByText(OH_CLARIFICATIONS, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(OH_REFERENCE, { exact: false })).toBeInTheDocument();
  });

  it("places the four figures in the requested sections and hides the figure marker", () => {
    const { container } = render(<OhClassification />);

    const section3 = screen.getByTestId("oh-section-msa-pd");
    const fig1 = section3.querySelector('img[src="/images/oh/fig1-localization-msa-vs-pd-paf.webp"]');
    const fig2 = section3.querySelector('img[src="/images/oh/fig2-norepinephrine-pre-vs-postganglionic.webp"]');
    expect(fig1).toBeTruthy();
    expect(fig2).toBeTruthy();
    expect(fig1).toHaveAttribute("alt", OH_FIGURES.fig1.alt);
    expect(fig2).toHaveAttribute("alt", OH_FIGURES.fig2.alt);

    const section4 = screen.getByTestId("oh-section-neurogenic");
    const fig3 = section4.querySelector('img[src="/images/oh/fig3-stepwise-head-up-tilt-test.webp"]');
    const fig4 = section4.querySelector('img[src="/images/oh/fig4-nms-vs-pots-vs-oh-tilt-profiles.webp"]');
    expect(fig3).toBeTruthy();
    expect(fig4).toBeTruthy();
    expect(fig3).toHaveAttribute("alt", OH_FIGURES.fig3.alt);
    expect(fig4).toHaveAttribute("alt", OH_FIGURES.fig4.alt);

    expect(screen.queryByText(/\[Figure: Localization of autonomic dysfunction/)).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\[Figure:/);
  });

  it("renders the heart-rate to blood-pressure ratio as a formula, not raw LaTeX", () => {
    const { container } = render(<OhClassification />);
    const formula = screen.getByTestId("oh-hr-sbp-ratio");

    expect(formula).toHaveTextContent("ΔHR");
    expect(formula).toHaveTextContent("|ΔSBP|");
    expect(formula).toHaveTextContent("0.5");
    expect(formula.textContent).not.toMatch(/\$\$/);
    expect(formula.textContent).not.toMatch(/\\frac/);
    expect(container.textContent).not.toMatch(/\$\$/);
    expect(container.textContent).not.toMatch(/\\frac/);
  });

  it("renders both tables and keeps orthostatic BP patterns as a list without a chart", () => {
    render(<OhClassification />);

    const classificationTable = screen.getByTestId("oh-classification-table").querySelector("table");
    const msaTable = screen.getByTestId("oh-msa-pd-table").querySelector("table");
    expect(classificationTable).toBeTruthy();
    expect(msaTable).toBeTruthy();

    expect(classificationTable?.querySelectorAll("tbody tr")).toHaveLength(OH_CLASSIFICATION_ROWS.length);
    expect(msaTable?.querySelectorAll("tbody tr")).toHaveLength(OH_MSA_PD_ROWS.length);
    expect(screen.getByTestId("oh-classification-table")).toHaveClass("overflow-x-auto");
    expect(screen.getByTestId("oh-msa-pd-table")).toHaveClass("overflow-x-auto");

    const patterns = screen.getByTestId("oh-bp-patterns");
    for (const item of OH_BP_PATTERNS) {
      expect(patterns).toHaveTextContent(item);
    }
    expect(patterns.querySelector("ul")).toBeTruthy();
    expect(patterns.querySelector("img")).toBeNull();
    expect(patterns.querySelector("svg")).toBeNull();
    expect(patterns.querySelector("canvas")).toBeNull();
  });
});

describe("OrthostaticPotsScreening OH tab", () => {
  it("exposes the OH reference on the existing orthostatic tab set", () => {
    render(<OrthostaticPotsScreening data={{}} onUpdate={() => undefined} />);

    expect(screen.queryByText(OH_TITLE)).not.toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole("tab", { name: /orthostatic hypotension/i }));
    expect(screen.getByText(OH_TITLE)).toBeInTheDocument();
    expect(screen.getByTestId("oh-classification-table")).toBeInTheDocument();
    expect(document.getElementById("orthostatic-hypotension")).toBeTruthy();
    // The tilt-test radio in OrthostaticIntoleranceSection already uses id="oh".
    expect(document.querySelectorAll("#orthostatic-hypotension")).toHaveLength(1);
  });
});
