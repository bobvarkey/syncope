import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ZoomableImage from "@/components/ZoomableImage";
import {
  OH_BP_PATTERNS,
  OH_BP_PATTERNS_CLOSE,
  OH_BP_PATTERNS_HEADING,
  OH_BP_PATTERNS_INTRO,
  OH_CLARIFICATIONS,
  OH_CLARIFICATIONS_LABEL,
  OH_CLASSIFICATION_COLUMNS,
  OH_CLASSIFICATION_HEADING,
  OH_CLASSIFICATION_ROWS,
  OH_FIGURES,
  OH_MSA_PD_COLUMNS,
  OH_MSA_PD_HEADING,
  OH_MSA_PD_INTRO,
  OH_MSA_PD_ROWS,
  OH_NEUROGENIC_HEADING,
  OH_NEUROGENIC_INTRO,
  OH_NEUROGENIC_RATIO,
  OH_PEARLS,
  OH_PEARLS_HEADING,
  OH_REFERENCE,
  OH_REFERENCE_LABEL,
  OH_TITLE,
  OH_UNAWARENESS_CLUES,
  OH_UNAWARENESS_CLUES_LABEL,
  OH_UNAWARENESS_CONTEXT,
  OH_UNAWARENESS_HEADING,
  OH_UNAWARENESS_INTRO,
  OH_UNAWARENESS_MECHANISMS,
  OH_UNAWARENESS_MECHANISMS_HEADING,
  OH_UNAWARENESS_SIGNIFICANCE,
  OH_UNAWARENESS_SIGNIFICANCE_LABEL,
} from "@/data/oh-classification";

const HrSbpRatioFormula = () => (
  <div
    data-testid="oh-hr-sbp-ratio"
    className="flex items-center justify-center gap-2 py-3 text-base sm:text-lg"
    role="img"
    aria-label="Delta HR over the absolute value of delta SBP is less than 0.5"
  >
    <span className="inline-flex flex-col items-center leading-none">
      <span className="px-2 pb-1">ΔHR</span>
      <span className="w-full border-t border-foreground" aria-hidden="true" />
      <span className="px-2 pt-1">|ΔSBP|</span>
    </span>
    <span>&lt; 0.5</span>
  </div>
);

const OhClassification = () => (
  <div className="space-y-4" data-testid="oh-classification">
    <Card>
      <CardHeader>
        <CardTitle className="text-xl leading-snug">{OH_TITLE}</CardTitle>
      </CardHeader>
    </Card>

    <Card data-testid="oh-section-classification">
      <CardHeader>
        <CardTitle className="text-lg">{OH_CLASSIFICATION_HEADING}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="w-full overflow-x-auto" data-testid="oh-classification-table">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {OH_CLASSIFICATION_COLUMNS.map((column) => (
                  <th key={column} className="px-3 py-2 text-left font-semibold align-bottom">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OH_CLASSIFICATION_ROWS.map((row) => (
                <tr key={row.type} className="border-b align-top">
                  <td className="px-3 py-2 font-medium">{row.type}</td>
                  <td className="px-3 py-2">{row.criteria}</td>
                  <td className="px-3 py-2">{row.characteristics}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-2" data-testid="oh-bp-patterns">
          <h3 className="text-base font-semibold">{OH_BP_PATTERNS_HEADING}</h3>
          <p className="text-sm">{OH_BP_PATTERNS_INTRO}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {OH_BP_PATTERNS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm">{OH_BP_PATTERNS_CLOSE}</p>
        </div>
      </CardContent>
    </Card>

    <Card data-testid="oh-section-unawareness">
      <CardHeader>
        <CardTitle className="text-lg">{OH_UNAWARENESS_HEADING}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p>{OH_UNAWARENESS_INTRO}</p>
        <p>{OH_UNAWARENESS_CONTEXT}</p>
        <div>
          <p className="font-medium">{OH_UNAWARENESS_MECHANISMS_HEADING}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {OH_UNAWARENESS_MECHANISMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p>
          <strong>{OH_UNAWARENESS_CLUES_LABEL}</strong> {OH_UNAWARENESS_CLUES}
        </p>
        <p>
          <strong>{OH_UNAWARENESS_SIGNIFICANCE_LABEL}</strong> {OH_UNAWARENESS_SIGNIFICANCE}
        </p>
      </CardContent>
    </Card>

    <Card data-testid="oh-section-msa-pd">
      <CardHeader>
        <CardTitle className="text-lg">{OH_MSA_PD_HEADING}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-sm">{OH_MSA_PD_INTRO}</p>
        <div className="w-full overflow-x-auto" data-testid="oh-msa-pd-table">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {OH_MSA_PD_COLUMNS.map((column) => (
                  <th key={column} className="px-3 py-2 text-left font-semibold align-bottom">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OH_MSA_PD_ROWS.map((row) => (
                <tr key={row.feature} className="border-b align-top">
                  <td className="px-3 py-2 font-medium">{row.feature}</td>
                  <td className="px-3 py-2">{row.msa}</td>
                  <td className="px-3 py-2">{row.pd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ZoomableImage
          src={OH_FIGURES.fig1.src}
          alt={OH_FIGURES.fig1.alt}
          data-testid="oh-figure-localization"
          className="mx-auto max-w-3xl"
        />
        <ZoomableImage
          src={OH_FIGURES.fig2.src}
          alt={OH_FIGURES.fig2.alt}
          data-testid="oh-figure-norepinephrine"
        />
      </CardContent>
    </Card>

    <Card data-testid="oh-section-neurogenic">
      <CardHeader>
        <CardTitle className="text-lg">{OH_NEUROGENIC_HEADING}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-sm">{OH_NEUROGENIC_INTRO}</p>
        <HrSbpRatioFormula />
        <p className="text-sm">{OH_NEUROGENIC_RATIO}</p>
        <ZoomableImage
          src={OH_FIGURES.fig3.src}
          alt={OH_FIGURES.fig3.alt}
          data-testid="oh-figure-tilt-steps"
          className="mx-auto max-w-xl"
        />
        <ZoomableImage
          src={OH_FIGURES.fig4.src}
          alt={OH_FIGURES.fig4.alt}
          data-testid="oh-figure-tilt-profiles"
          className="mx-auto max-w-xl"
        />
      </CardContent>
    </Card>

    <Card data-testid="oh-section-pearls">
      <CardHeader>
        <CardTitle className="text-lg">{OH_PEARLS_HEADING}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <ul className="list-disc space-y-1 pl-5">
          {OH_PEARLS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>{OH_CLARIFICATIONS_LABEL}</strong> {OH_CLARIFICATIONS}
        </p>
        <p>
          <strong>{OH_REFERENCE_LABEL}</strong> {OH_REFERENCE}
        </p>
      </CardContent>
    </Card>
  </div>
);

export default OhClassification;
