import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OhClassification from "@/components/questionnaire/OhClassification";
import { Activity, AlertTriangle, ClipboardList, Info, ShieldAlert } from "lucide-react";
import potsManagementPathway from "@/assets/pots-management-pathway.jpeg.asset.json";
import {
  OI_CLINICAL_PEARLS,
  OI_HEDS_ASSOCIATION,
  OI_INVESTIGATIONS,
  OI_PHENOTYPES,
  OI_RED_FLAGS,
  OI_SCREENING_GROUPS,
  POTS_ADDITIONAL_INVESTIGATIONS,
  POTS_BASELINE_INVESTIGATIONS,
  POTS_CLINICAL_PEARLS,
  POTS_CRITERIA,
  POTS_DIAGNOSTIC_OUTPUT,
  POTS_EXCLUSIONS,
  POTS_NONPHARMACOLOGICAL_MANAGEMENT,
  POTS_PHARMACOLOGY,
  POTS_PHENOTYPES,
  POTS_SCREENING_GROUPS,
  POTS_STANDING_TEST,
  type ScreeningGroup,
} from "@/data/orthostatic-pots-screening";

interface OrthostaticPotsScreeningProps {
  data: any;
  onUpdate: (data: any) => void;
}

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const CheckboxGroup = ({
  idPrefix,
  title,
  description,
  items,
  selected,
  onChange,
  tone = "default",
}: {
  idPrefix: string;
  title: string;
  description?: string;
  items: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  tone?: "default" | "danger";
}) => (
  <div className="space-y-3">
    <div>
      <h4
        className={`text-sm font-semibold ${tone === "danger" ? "text-destructive" : "text-foreground"}`}
      >
        {title}
      </h4>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
    </div>
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => {
        const id = `${idPrefix}-${slug(item)}`;
        const checked = selected.includes(item);
        return (
          <div key={item} className="flex items-start space-x-2">
            <Checkbox
              id={id}
              checked={checked}
              onCheckedChange={(isChecked) =>
                onChange(
                  isChecked ? [...selected, item] : selected.filter((value) => value !== item),
                )
              }
            />
            <Label htmlFor={id} className="text-sm font-normal leading-snug">
              {item}
            </Label>
          </div>
        );
      })}
    </div>
  </div>
);

const GroupGrid = ({
  tabPrefix,
  groups,
  selectedFor,
  setFor,
}: {
  tabPrefix: string;
  groups: ScreeningGroup[];
  selectedFor: (key: string) => string[];
  setFor: (key: string, next: string[]) => void;
}) => (
  <div className="space-y-6">
    {groups.map((group) => (
      <CheckboxGroup
        key={group.id}
        idPrefix={`${tabPrefix}-${group.id}`}
        title={group.title}
        description={group.description}
        items={group.items}
        selected={selectedFor(group.id)}
        onChange={(next) => setFor(group.id, next)}
      />
    ))}
  </div>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5 text-sm">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const OrthostaticPotsScreening = ({ data, onUpdate }: OrthostaticPotsScreeningProps) => {
  const oi = (data?.oiScreening ?? {}) as Record<string, unknown>;
  const pots = (data?.potsScreening ?? {}) as Record<string, unknown>;

  const setOi = (key: string, next: string[]) =>
    onUpdate({ oiScreening: { ...oi, [key]: next } });
  const setPots = (key: string, next: string[]) =>
    onUpdate({ potsScreening: { ...pots, [key]: next } });

  const oiSelected = (key: string) => asStringArray(oi[key]);
  const potsSelected = (key: string) => asStringArray(pots[key]);

  const isOhHash = () => {
    if (typeof window === "undefined") return false;
    const hash = window.location.hash.replace("#", "");
    return hash === "orthostatic-hypotension";
  };

  const [tab, setTab] = useState(() => (isOhHash() ? "oh" : "oi"));

  useEffect(() => {
    const sync = () => {
      if (isOhHash()) setTab("oh");
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (tab !== "oh" || !isOhHash()) return;
    document.getElementById("orthostatic-hypotension")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [tab]);

  return (
    <div id="orthostatic-hypotension" className="scroll-mt-24">
      <Tabs value={tab} onValueChange={setTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="oi" className="whitespace-normal px-2 text-xs leading-tight sm:text-sm">
          Orthostatic Intolerance
        </TabsTrigger>
        <TabsTrigger value="pots" className="whitespace-normal px-2 text-xs leading-tight sm:text-sm">
          POTS
        </TabsTrigger>
        <TabsTrigger
          value="oh"
          className="whitespace-normal px-2 text-xs leading-tight sm:text-sm"
          aria-label="Orthostatic hypotension"
        >
          OH
        </TabsTrigger>
      </TabsList>

      {/* ───────── Orthostatic intolerance ───────── */}
      <TabsContent value="oi" className="space-y-4 pt-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Symptom screening
            </CardTitle>
            <CardDescription>Select all symptoms and factors present</CardDescription>
          </CardHeader>
          <CardContent>
            <GroupGrid
              tabPrefix="oi"
              groups={OI_SCREENING_GROUPS}
              selectedFor={oiSelected}
              setFor={setOi}
            />
          </CardContent>
        </Card>

        <Card className="border-destructive/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="h-5 w-5" />
              Red flags
            </CardTitle>
            <CardDescription>Features requiring urgent cardiovascular evaluation</CardDescription>
          </CardHeader>
          <CardContent>
            <CheckboxGroup
              idPrefix="oi-red-flags"
              title="Red-flag features"
              items={OI_RED_FLAGS}
              selected={oiSelected("redFlags")}
              onChange={(next) => setOi("redFlags", next)}
              tone="danger"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Diagnostic phenotypes
            </CardTitle>
            <CardDescription>Thresholds and timing used to classify OI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-2 pr-3 font-semibold">Condition</th>
                    <th className="py-2 pr-3 font-semibold">Criterion</th>
                    <th className="py-2 font-semibold">Timing / pattern</th>
                  </tr>
                </thead>
                <tbody>
                  {OI_PHENOTYPES.map((phenotype) => (
                    <tr key={phenotype.condition} className="border-b border-border/50 align-top">
                      <td className="py-2 pr-3 font-medium">{phenotype.condition}</td>
                      <td className="py-2 pr-3 text-muted-foreground">{phenotype.criterion}</td>
                      <td className="py-2 text-muted-foreground">{phenotype.timing ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investigations</CardTitle>
            <CardDescription>Select investigations performed or planned</CardDescription>
          </CardHeader>
          <CardContent>
            <CheckboxGroup
              idPrefix="oi-investigations"
              title="Orthostatic and autonomic investigations"
              items={OI_INVESTIGATIONS}
              selected={oiSelected("investigations")}
              onChange={(next) => setOi("investigations", next)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>hEDS association — Novak et al.</CardTitle>
            <CardDescription>
              {OI_HEDS_ASSOCIATION.hEdsPatients} hEDS patients vs{" "}
              {OI_HEDS_ASSOCIATION.healthyControls} healthy controls
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {OI_HEDS_ASSOCIATION.findings.map((finding) => (
                <div key={finding.label} className="rounded-md border border-border bg-muted/40 p-2">
                  <p className="text-xl font-bold text-primary">{finding.percent}%</p>
                  <p className="text-xs leading-snug text-muted-foreground">{finding.label}</p>
                </div>
              ))}
            </div>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Key finding:</strong> {OI_HEDS_ASSOCIATION.keyFinding}
                <br />
                <span className="text-xs text-muted-foreground">
                  <strong>Limitation:</strong> {OI_HEDS_ASSOCIATION.limitation}
                </span>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Clinical pearls</CardTitle>
          </CardHeader>
          <CardContent>
            <BulletList items={OI_CLINICAL_PEARLS} />
          </CardContent>
        </Card>
      </TabsContent>

      {/* ───────── POTS ───────── */}
      <TabsContent value="pots" className="space-y-4 pt-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Symptom and association screening
            </CardTitle>
            <CardDescription>Select all symptoms, associations and triggers present</CardDescription>
          </CardHeader>
          <CardContent>
            <GroupGrid
              tabPrefix="pots"
              groups={POTS_SCREENING_GROUPS}
              selectedFor={potsSelected}
              setFor={setPots}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Mandatory diagnostic criteria
            </CardTitle>
            <CardDescription>All five criteria must be met</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Diagnostic logic:</strong> ALL criteria (P1–P5) are required.
              </AlertDescription>
            </Alert>
            <div className="space-y-3">
              {POTS_CRITERIA.map((criterion) => {
                const id = `pots-criterion-${criterion.id}`;
                const selected = potsSelected("criteria");
                const checked = selected.includes(criterion.id);
                return (
                  <div key={criterion.id} className="flex items-start gap-3">
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={(isChecked) =>
                        setPots(
                          "criteria",
                          isChecked
                            ? [...selected, criterion.id]
                            : selected.filter((value) => value !== criterion.id),
                        )
                      }
                    />
                    <div className="space-y-0.5">
                      <Label htmlFor={id} className="flex items-center gap-2 text-sm font-medium">
                        <Badge variant="outline">{criterion.id}</Badge>
                        {criterion.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">{criterion.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active standing test</CardTitle>
            <CardDescription>
              Supine rest {POTS_STANDING_TEST.supineRestMinutes}; measure at{" "}
              {POTS_STANDING_TEST.measurementMinutes}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Record at each interval</h4>
              <BulletList items={POTS_STANDING_TEST.recordAtEachInterval} />
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Calculated parameters</h4>
              <BulletList items={POTS_STANDING_TEST.calculatedParameters} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>POTS phenotypes</CardTitle>
            <CardDescription>Mechanistic patterns may overlap</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {POTS_PHENOTYPES.map((phenotype) => (
              <div key={phenotype.type} className="rounded-lg border border-border p-3">
                <h4 className="font-semibold">{phenotype.type}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                  {phenotype.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                {phenotype.supportive && (
                  <p className="mt-2 text-xs">
                    <span className="font-semibold">Supportive:</span>{" "}
                    {phenotype.supportive.join("; ")}
                  </p>
                )}
                {phenotype.caution && (
                  <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                    <span className="font-semibold">Caution:</span> {phenotype.caution}
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Exclude secondary causes
            </CardTitle>
            <CardDescription>Select all secondary causes screened for or excluded</CardDescription>
          </CardHeader>
          <CardContent>
            <CheckboxGroup
              idPrefix="pots-exclusions"
              title="Secondary causes of orthostatic tachycardia"
              items={POTS_EXCLUSIONS}
              selected={potsSelected("exclusions")}
              onChange={(next) => setPots("exclusions", next)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investigations</CardTitle>
            <CardDescription>Baseline and additional testing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <CheckboxGroup
              idPrefix="pots-baseline"
              title="Baseline investigations"
              items={POTS_BASELINE_INVESTIGATIONS}
              selected={potsSelected("baselineInvestigations")}
              onChange={(next) => setPots("baselineInvestigations", next)}
            />
            <CheckboxGroup
              idPrefix="pots-additional"
              title="Additional investigations"
              items={POTS_ADDITIONAL_INVESTIGATIONS}
              selected={potsSelected("additionalInvestigations")}
              onChange={(next) => setPots("additionalInvestigations", next)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Management</CardTitle>
            <CardDescription>Non-pharmacological measures and phenotype-guided therapy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Non-pharmacological</h4>
              <BulletList items={POTS_NONPHARMACOLOGICAL_MANAGEMENT} />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-2 pr-3 font-semibold">Clinical pattern</th>
                    <th className="py-2 font-semibold">Options</th>
                  </tr>
                </thead>
                <tbody>
                  {POTS_PHARMACOLOGY.map((row) => (
                    <tr key={row.pattern} className="border-b border-border/50 align-top">
                      <td className="py-2 pr-3 font-medium">{row.pattern}</td>
                      <td className="py-2 text-muted-foreground">{row.options.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figure className="space-y-2 border-t border-border pt-5">
              <h4 className="text-sm font-semibold">POTS management pathway</h4>
              <img
                src={potsManagementPathway.url}
                alt="POTS management flowchart covering diagnostic confirmation, first-line lifestyle measures, symptom reassessment, and phenotype-guided medication options"
                loading="lazy"
                className="mx-auto h-auto w-full max-w-3xl rounded-sm border border-border"
              />
              <figcaption className="text-xs leading-relaxed text-muted-foreground">
                Medication choices and doses shown are reference information; verify them against current local guidance
                and individual contraindications.{" "}
                <a
                  href={potsManagementPathway.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Open full-size image
                </a>
              </figcaption>
            </figure>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Diagnostic output</CardTitle>
            <CardDescription>Interpretation by criteria status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-2 pr-3 font-semibold">Scenario</th>
                    <th className="py-2 font-semibold">Output</th>
                  </tr>
                </thead>
                <tbody>
                  {POTS_DIAGNOSTIC_OUTPUT.map((row) => (
                    <tr key={row.scenario} className="border-b border-border/50 align-top">
                      <td className="py-2 pr-3 font-medium">{row.scenario}</td>
                      <td className="py-2 text-muted-foreground">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Clinical pearls</CardTitle>
          </CardHeader>
          <CardContent>
            <BulletList items={POTS_CLINICAL_PEARLS} />
          </CardContent>
        </Card>
      </TabsContent>

      {/* ───────── Orthostatic hypotension ───────── */}
      <TabsContent value="oh" className="space-y-4 pt-4">
        <OhClassification />
      </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrthostaticPotsScreening;
