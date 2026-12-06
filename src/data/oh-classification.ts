export const OH_TITLE =
  "Orthostatic hypotension (OH): Classification and pathophysiology";

export const OH_CLASSIFICATION_HEADING = "1. Classification of orthostatic hypotension";

export const OH_CLASSIFICATION_COLUMNS = [
  "Type",
  "Diagnostic criteria",
  "Clinical characteristics",
] as const;

export const OH_CLASSIFICATION_ROWS = [
  {
    type: "Classical OH",
    criteria:
      "Sustained fall in SBP ≥20 mmHg or DBP ≥10 mmHg within 3 minutes of standing or head-up tilt ≥60°. The ≥30/15 mmHg threshold is an alternative proposed for patients with BP > 150/90 or supine hypertension.",
    characteristics: "Autonomic failure, hypovolaemia or medication-induced hypotension",
  },
  {
    type: "OH with supine hypertension [Supine Hypertension–Orthostatic Hypotension (SH–OH)]",
    criteria:
      "Supine BP (lying flat), ≥ 140/90 mmHg or ≥ 150/90 mmHg with fall in SBP ≥30 mmHg or DBP ≥15 mmHg",
    characteristics: "Higher baseline BP influences the magnitude of orthostatic BP reduction",
  },
  {
    type: "Delayed OH",
    criteria: "Sustained fall meeting OH criteria after 3 minutes of standing",
    characteristics: "May represent early or evolving autonomic failure",
  },
  {
    type: "Initial OH",
    criteria:
      "Transient fall in SBP ≥40 mmHg or DBP ≥20 mmHg within 15 seconds, usually recovering within 30 seconds",
    characteristics: "Common in young adults; requires continuous beat-to-beat BP monitoring",
  },
  {
    type: "Delayed BP recovery",
    criteria: "SBP remains ≥20 mmHg below baseline at 30 seconds but recovers within 3 minutes",
    characteristics:
      "Associated with ageing, antihypertensive therapy, diabetic autonomic neuropathy, falls and fractures",
  },
] as const;

export const OH_BP_PATTERNS_HEADING = "Orthostatic blood pressure patterns";
export const OH_BP_PATTERNS_INTRO = "Illustrative changes in systolic BP following standing";
export const OH_BP_PATTERNS = [
  "Normal response",
  "Classical OH",
  "Delayed OH",
  "Initial OH",
  "Delayed BP recovery",
] as const;
export const OH_BP_PATTERNS_CLOSE =
  "These patterns may coexist and are influenced by hydration, meals, ambient temperature, medications and preceding recumbency.";

export const OH_UNAWARENESS_HEADING = "2. Hypotensive unawareness";
export const OH_UNAWARENESS_INTRO =
  "Hypotensive unawareness refers to the absence or reduced perception of symptoms despite a significant orthostatic fall in BP.";
export const OH_UNAWARENESS_CONTEXT =
  "It is particularly encountered in neurodegenerative autonomic disorders, including Parkinson's disease (PD), multiple system atrophy (MSA) and pure autonomic failure (PAF).";
export const OH_UNAWARENESS_MECHANISMS_HEADING = "Possible mechanisms:";
export const OH_UNAWARENESS_MECHANISMS = [
  "Adaptation to recurrent or chronic hypotension.",
  "Altered cerebral autoregulation.",
  "Impaired central processing of visceral and cardiovascular signals.",
  "Reduced interoceptive awareness.",
] as const;
export const OH_UNAWARENESS_CLUES_LABEL = "Clinical clues:";
export const OH_UNAWARENESS_CLUES =
  "Unexplained falls, cognitive slowing while upright, fatigue, gait deterioration, coat-hanger pain or episodes of reduced responsiveness without preceding dizziness.";
export const OH_UNAWARENESS_SIGNIFICANCE_LABEL = "Clinical significance:";
export const OH_UNAWARENESS_SIGNIFICANCE =
  "Absence of dizziness does not exclude clinically significant OH. Routine orthostatic BP measurements are essential in patients with suspected autonomic failure, even when asymptomatic.";

export const OH_MSA_PD_HEADING = "3. Neurogenic OH in MSA versus Parkinson's disease";
export const OH_MSA_PD_INTRO =
  "Both are α-synucleinopathies but differ in the predominant anatomical distribution of autonomic degeneration.";
export const OH_MSA_PD_COLUMNS = ["Feature", "MSA", "Parkinson's disease"] as const;
export const OH_MSA_PD_ROWS = [
  {
    feature: "Predominant autonomic lesion",
    msa: "Central and preganglionic",
    pd: "Peripheral and postganglionic, with central involvement",
  },
  {
    feature: "Primary cellular pathology",
    msa: "Oligodendroglial",
    pd: "Neuronal",
  },
  {
    feature: "Hallmark inclusion",
    msa: "Glial cytoplasmic inclusions (Papp–Lantos bodies)",
    pd: "Lewy bodies and Lewy neurites",
  },
  {
    feature: "Major sites of autonomic damage",
    msa: "Brainstem autonomic centres and intermediolateral spinal cord",
    pd: "Sympathetic ganglia and peripheral autonomic nerve terminals",
  },
  {
    feature: "Cardiac sympathetic innervation",
    msa: "Relatively preserved",
    pd: "Frequently reduced",
  },
  {
    feature: "Cardiac ¹²³I-MIBG uptake",
    msa: "Usually preserved",
    pd: "Frequently reduced",
  },
  {
    feature: "Cardiac ¹⁸F-fluorodopamine PET",
    msa: "Relatively preserved uptake",
    pd: "Reduced uptake",
  },
  {
    feature: "Autonomic failure",
    msa: "Often early and severe",
    pd: "Variable onset and severity",
  },
] as const;

export const OH_NEUROGENIC_HEADING = "4. Identifying neurogenic orthostatic hypotension";
export const OH_NEUROGENIC_INTRO =
  "A disproportionately small compensatory increase in heart rate despite a significant fall in BP suggests neurogenic OH.";
export const OH_NEUROGENIC_RATIO =
  "A ratio below 0.5 beats/min/mmHg supports neurogenic OH, provided there is no confounding beta-blocker therapy, pacemaker dependency or significant chronotropic dysfunction.";

export const OH_PEARLS_HEADING = "Key clinical pearls";
export const OH_PEARLS = [
  "Delayed OH may precede classical neurogenic OH.",
  "Hypotensive unawareness can mask severe autonomic failure.",
  "MSA predominantly causes preganglionic dysfunction, whereas PD and PAF frequently involve postganglionic sympathetic denervation.",
  "Supine hypertension and orthostatic hypotension frequently coexist in autonomic failure.",
] as const;

export const OH_CLARIFICATIONS_LABEL = "Clarifications to the original text:";
export const OH_CLARIFICATIONS =
  "The preganglionic/postganglionic distinction is not absolute; peripheral autonomic involvement can occur in MSA. Cardiac sympathetic PET imaging uses ¹⁸F-fluorodopamine rather than conventional ¹⁸F-fluorodopa.";

export const OH_REFERENCE_LABEL = "Reference:";
export const OH_REFERENCE =
  "Clinical evaluation of orthostatic hypotension, Annals of Clinical Neurophysiology, 2023.";

export const OH_FIGURES = {
  fig1: {
    src: "/images/oh/fig1-localization-msa-vs-pd-paf.webp",
    alt: "Diagram comparing localization of autonomic dysfunction in multiple system atrophy (MSA) versus Parkinson’s disease and pure autonomic failure (PD/PAF). In MSA a preganglionic lesion is marked between the brainstem and spinal intermediolateral column and the ganglion, with a relatively preserved postganglionic pathway to the heart labelled preserved cardiac nerves. In PD/PAF the preganglionic pathway is preserved and a postganglionic lesion is marked, labelled cardiac denervation. A key identifies the predominant lesion and the relatively preserved pathway.",
  },
  fig2: {
    src: "/images/oh/fig2-norepinephrine-pre-vs-postganglionic.webp",
    alt: "Three-panel diagram of preganglionic and postganglionic autonomic pathways with plasma norepinephrine when supine and standing. Panel A shows an intact pathway with vasoconstriction on standing and a rise in plasma norepinephrine. Panel B shows a postganglionic lesion with little increase in norepinephrine on standing. Panel C shows a preganglionic lesion with a blunted standing increase in plasma norepinephrine compared with the intact pathway.",
  },
  fig3: {
    src: "/images/oh/fig3-stepwise-head-up-tilt-test.webp",
    alt: "Infographic titled A stepwise approach to the head-up tilt table test. Four steps cover test preparation (avoiding caffeine, nicotine, food, alcohol, and holding certain cardiovascular and vasoactive medicines), autonomic laboratory equipment (motorized tilt table, rapid tilt, finger cuff at heart level, and safety features), heart-rate and blood-pressure processing (ECG and continuous beat-to-beat finger-cuff monitoring plotted with heart rate), and the tilt protocol (supine rest, baseline BP and HR, then tilt to 70 degrees for at least 10 minutes and up to 40 minutes if needed). A central illustration shows a patient on a tilt table with ECG, a brachial blood-pressure cuff, and finger-cuff monitoring, and a diagram of tilt from 0 to 70 degrees.",
  },
  fig4: {
    src: "/images/oh/fig4-nms-vs-pots-vs-oh-tilt-profiles.webp",
    alt: "Comparison of neurally mediated syncope (NMS), postural orthostatic tachycardia syndrome (POTS), and neurogenic orthostatic hypotension (OH). A table contrasts heart rate, blood pressure, and blood-pressure criteria for each condition. Below, three head-up tilt recordings plot heart rate and blood pressure over time: NMS with a sudden drop in heart rate and blood pressure at syncope; POTS with a sustained heart-rate rise and stable blood pressure; and OH with a sustained blood-pressure drop and a blunted heart-rate response.",
  },
} as const;
