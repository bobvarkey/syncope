/** Structured screening content for orthostatic intolerance (OI) and POTS. */

export type ScreeningGroup = {
  id: string;
  title: string;
  description?: string;
  items: string[];
};

export type OiPhenotype = {
  condition: string;
  criterion: string;
  timing?: string;
};

export type PotsPhenotype = {
  type: string;
  features: string[];
  supportive?: string[];
  caution?: string;
};

export type PotsCriterion = {
  id: string;
  label: string;
  detail: string;
};

export const OI_SCREENING_GROUPS: ScreeningGroup[] = [
  {
    id: "orthostatic",
    title: "Orthostatic symptoms",
    items: [
      "Dizziness on standing",
      "Lightheadedness",
      "Presyncope",
      "Syncope",
      "Visual dimming",
      "Blurred vision",
      "Orthostatic headache",
      "Palpitations",
      "Nausea",
      "Generalized weakness",
      "Unsteadiness",
    ],
  },
  {
    id: "cognitive",
    title: "Cognitive symptoms",
    items: [
      "Brain fog",
      "Impaired attention",
      "Reduced working memory",
      "Slowed information processing",
      "Difficulty maintaining mental stamina",
      "Cognitive deterioration during upright posture",
    ],
  },
  {
    id: "fatigue",
    title: "Fatigue symptoms",
    items: [
      "Profound physical exhaustion",
      "Reduced exercise tolerance",
      "Delayed recovery after exertion",
      "Post-exertional malaise",
    ],
  },
  {
    id: "aggravating",
    title: "Aggravating factors",
    items: [
      "Prolonged standing",
      "Heat exposure",
      "Hot showers",
      "Dehydration",
      "Large meals",
      "Physical exertion",
    ],
  },
  {
    id: "relieving",
    title: "Relieving factors",
    items: [
      "Lying supine",
      "Sitting",
      "Leg elevation",
      "Physical counterpressure maneuvers",
      "Volume replacement",
    ],
  },
];

export const OI_PHENOTYPES: OiPhenotype[] = [
  {
    condition: "Initial orthostatic hypotension",
    criterion: "Systolic drop > 40 mmHg or diastolic drop > 20 mmHg",
    timing: "Within 15 seconds — transient immediate blood pressure fall",
  },
  {
    condition: "Classical orthostatic hypotension",
    criterion: "Systolic drop ≥ 20 mmHg or diastolic drop ≥ 10 mmHg",
    timing: "Within 3 minutes of standing",
  },
  {
    condition: "Delayed orthostatic hypotension",
    criterion: "Systolic drop ≥ 20 mmHg or diastolic drop ≥ 10 mmHg",
    timing: "Onset after 3 minutes",
  },
  {
    condition: "POTS",
    criterion:
      "Heart-rate increase ≥ 30 bpm in adults (≥ 40 bpm in adolescents), without significant orthostatic hypotension",
    timing: "Within 10 minutes of standing",
  },
  {
    condition: "Orthostatic cerebral hypoperfusion syndrome (OCHOS)",
    criterion:
      "Orthostatic symptoms with an abnormal reduction in cerebral blood-flow velocity during tilt, without explanatory orthostatic hypotension and after excluding other causes of cerebral hypoperfusion",
  },
  {
    condition: "Hypocapnic cerebral hypoperfusion (HYCH)",
    criterion:
      "Orthostatic symptoms with reduced end-tidal carbon dioxide and reduced cerebral blood-flow velocity",
  },
  {
    condition: "Vasovagal syncope",
    criterion:
      "Typical prodrome with hypotension, relative bradycardia or cardioinhibition in some patients, and transient loss of consciousness",
  },
];

export const OI_INVESTIGATIONS: string[] = [
  "Supine and standing blood pressure",
  "Supine and standing heart rate",
  "10-minute active standing test",
  "Tilt-table testing",
  "Continuous beat-to-beat blood pressure monitoring",
  "Transcranial Doppler monitoring during tilt",
  "End-tidal carbon dioxide monitoring",
  "ECG",
  "Holter monitoring when indicated",
  "Formal autonomic reflex testing",
];

export const OI_HEDS_ASSOCIATION = {
  study: "Novak et al.",
  hEdsPatients: 270,
  healthyControls: 29,
  findings: [
    { label: "Orthostatic lightheadedness", percent: 73 },
    { label: "Reduced orthostatic cerebral blood-flow velocity", percent: 79 },
    { label: "POTS", percent: 33 },
    { label: "Hypocapnic cerebral hypoperfusion", percent: 22 },
    { label: "Orthostatic cerebral hypoperfusion syndrome", percent: 18 },
  ],
  keyFinding:
    "Reduced orthostatic cerebral blood flow independently predicted orthostatic lightheadedness.",
  limitation: "Specialized retrospective referral cohort; not population prevalence.",
};

export const OI_CLINICAL_PEARLS: string[] = [
  "Normal orthostatic blood pressure does not exclude orthostatic intolerance.",
  "Normal heart rate and blood pressure responses do not exclude cerebral hypoperfusion.",
  "Transcranial Doppler and capnography may identify abnormalities missed by conventional tilt testing.",
  "Orthostatic headache also warrants consideration of spontaneous intracranial hypotension.",
  "Cerebral hypoperfusion thresholds require laboratory-specific interpretation.",
];

export const OI_RED_FLAGS: string[] = [
  "Syncope during exertion",
  "Syncope while supine",
  "Syncope with chest pain",
  "Associated cardiac arrhythmia",
  "New focal neurological deficits",
  "Family history of sudden cardiac death",
];

export const POTS_SCREENING_GROUPS: ScreeningGroup[] = [
  {
    id: "cardiovascular",
    title: "Cardiovascular symptoms",
    items: [
      "Postural tachycardia",
      "Palpitations",
      "Orthostatic dizziness",
      "Presyncope",
      "Occasional syncope",
      "Chest discomfort",
      "Exercise intolerance",
      "Dependent acrocyanosis",
      "Lower limb venous pooling",
    ],
  },
  {
    id: "neurological",
    title: "Neurological symptoms",
    items: [
      "Brain fog",
      "Impaired concentration",
      "Short-term memory difficulty",
      "Reduced working memory",
      "Headache",
      "Migraine",
      "Tremulousness",
      "Generalized weakness",
    ],
  },
  {
    id: "systemic",
    title: "Systemic symptoms",
    items: [
      "Chronic fatigue",
      "Sleep disturbance",
      "Heat intolerance",
      "Excessive sweating",
      "Nausea",
      "Early satiety",
      "Abdominal bloating",
      "Constipation",
      "Diarrhea",
      "Post-exertional symptom exacerbation",
    ],
  },
  {
    id: "associated",
    title: "Associated conditions",
    items: [
      "Hypermobile Ehlers-Danlos syndrome",
      "Hypermobility spectrum disorder",
      "Small fiber neuropathy",
      "Migraine",
      "ME/CFS",
      "Post-COVID syndrome",
      "Gastrointestinal dysmotility",
      "Gastroparesis",
    ],
  },
  {
    id: "aggravating",
    title: "Aggravating factors",
    items: [
      "Prolonged standing",
      "Heat",
      "Dehydration",
      "Large meals",
      "Menstruation",
      "Acute illness",
      "Physical exertion",
    ],
  },
];

export const POTS_CRITERIA: PotsCriterion[] = [
  {
    id: "P1",
    label: "Sustained orthostatic heart-rate increase",
    detail:
      "≥ 30 bpm in adults (≥ 40 bpm, age 12–19) within 10 minutes, with at least 2 abnormal readings at least 1 minute apart.",
  },
  {
    id: "P2",
    label: "Absence of significant sustained orthostatic hypotension",
    detail: "No systolic drop ≥ 20 mmHg or diastolic drop ≥ 10 mmHg.",
  },
  {
    id: "P3",
    label: "Frequent orthostatic symptoms",
    detail: "Symptoms worsen upright and improve with recumbency.",
  },
  {
    id: "P4",
    label: "Chronicity",
    detail: "Duration of at least 3 months.",
  },
  {
    id: "P5",
    label: "No alternative explanation",
    detail: "No alternative condition adequately explaining the orthostatic tachycardia.",
  },
];

export const POTS_STANDING_TEST = {
  supineRestMinutes: "5–10 minutes",
  measurementMinutes: "1, 3, 5, 8 and 10 minutes",
  recordAtEachInterval: [
    "Heart rate",
    "Systolic blood pressure",
    "Diastolic blood pressure",
    "Orthostatic symptoms",
  ],
  calculatedParameters: [
    "Delta heart rate",
    "Delta systolic blood pressure",
    "Delta diastolic blood pressure",
    "Maximum sustained heart-rate increase",
  ],
};

export const POTS_PHENOTYPES: PotsPhenotype[] = [
  {
    type: "Neuropathic POTS",
    features: [
      "Dependent venous pooling",
      "Dependent acrocyanosis",
      "Distal sudomotor abnormalities",
      "Small fiber neuropathy",
    ],
    supportive: ["QSART", "Skin biopsy", "Autonomic reflex testing"],
  },
  {
    type: "Hyperadrenergic POTS",
    features: [
      "Prominent tremulousness",
      "Palpitations",
      "Excessive sympathetic symptoms",
      "Orthostatic blood-pressure elevation",
    ],
    supportive: [
      "Standing plasma norepinephrine ≥ 600 pg/mL",
      "Orthostatic systolic blood-pressure increase ≥ 10 mmHg",
    ],
    caution:
      "Elevated norepinephrine may also reflect compensatory sympathetic activation.",
  },
  {
    type: "Hypovolemic POTS",
    features: [
      "Reduced circulating blood volume",
      "Volume-sensitive orthostatic symptoms",
      "Improvement with volume expansion",
    ],
  },
  {
    type: "Hypermobility-associated POTS",
    features: [
      "Generalized joint hypermobility",
      "Recurrent joint instability",
      "Chronic musculoskeletal pain",
      "Dependent venous pooling",
      "Gastrointestinal symptoms",
    ],
    supportive: ["Beighton score", "2017 hEDS diagnostic criteria", "HSD assessment"],
  },
];

export const POTS_EXCLUSIONS: string[] = [
  "Anemia",
  "Iron deficiency",
  "Dehydration",
  "Acute blood loss",
  "Hyperthyroidism",
  "Adrenal insufficiency",
  "Fever",
  "Active infection",
  "Acute pain",
  "Prolonged bed rest",
  "Medication-induced tachycardia",
  "Stimulant use",
  "Inappropriate sinus tachycardia",
  "Supraventricular tachycardia",
  "Other cardiac arrhythmias",
];

export const POTS_BASELINE_INVESTIGATIONS: string[] = [
  "Complete blood count",
  "Serum ferritin",
  "Serum electrolytes",
  "Renal function",
  "Thyroid function",
  "Morning serum cortisol",
  "12-lead ECG",
  "Holter monitoring when indicated",
];

export const POTS_ADDITIONAL_INVESTIGATIONS: string[] = [
  "Tilt-table testing",
  "Autonomic reflex testing",
  "Supine and standing plasma norepinephrine",
  "QSART",
  "Skin biopsy",
  "Transcranial Doppler during tilt",
  "Capnography",
  "Echocardiography when indicated",
];

export const POTS_NONPHARMACOLOGICAL_MANAGEMENT: string[] = [
  "Adequate fluid intake",
  "Increased salt intake when not contraindicated",
  "Abdominal and lower limb compression",
  "Individualized recumbent exercise",
  "Activity pacing when post-exertional malaise is present",
  "Avoid prolonged standing and excessive heat",
  "Small frequent meals",
  "Sleep optimization",
];

export const POTS_PHARMACOLOGY: { pattern: string; options: string[] }[] = [
  { pattern: "Excessive tachycardia", options: ["Low-dose propranolol", "Ivabradine"] },
  {
    pattern: "Low blood pressure or venous pooling",
    options: ["Midodrine"],
  },
  { pattern: "Suspected hypovolemia", options: ["Fludrocortisone"] },
  {
    pattern: "Prominent hyperadrenergic features",
    options: ["Clonidine", "Methyldopa"],
  },
  {
    pattern: "Selected persistent orthostatic tachycardia",
    options: ["Pyridostigmine"],
  },
];

export const POTS_DIAGNOSTIC_OUTPUT: { scenario: string; output: string }[] = [
  { scenario: "All mandatory criteria met", output: "Meets clinical criteria for POTS" },
  {
    scenario: "Incomplete criteria",
    output: "Orthostatic intolerance; POTS not yet established",
  },
  {
    scenario: "Significant orthostatic hypotension present",
    output: "Evaluate orthostatic hypotension rather than classical POTS",
  },
  {
    scenario: "Secondary cause identified",
    output: "Secondary orthostatic tachycardia",
  },
  { scenario: "Insufficient data", output: "Further orthostatic assessment required" },
];

export const POTS_CLINICAL_PEARLS: string[] = [
  "POTS is not synonymous with autonomic failure.",
  "A standing heart rate above 120 bpm is not mandatory for diagnosis.",
  "Transient initial orthostatic hypotension does not necessarily exclude POTS.",
  "Neuropathic, hyperadrenergic and hypovolemic mechanisms may overlap.",
  "POTS associated with hEDS may coexist with small fiber neuropathy.",
  "Orthostatic tachycardia alone is insufficient for diagnosis.",
];
