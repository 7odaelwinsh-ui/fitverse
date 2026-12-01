import type { Supplement } from '../types/supplement';

export type { Supplement };

const ods = (slug: string) => `https://ods.od.nih.gov/factsheets/${slug}-HealthProfessional/`;

export const supplements: Supplement[] = [
  {
    id: 'creatine',
    name: 'Creatine',
    group: 'Performance',
    summary:
      'Creatine is a compound stored mainly in muscle and used in rapid energy recycling. Creatine monohydrate is the most studied supplemental form.',
    evidence:
      'Evidence supports modest improvements in repeated high-intensity efforts and gains in strength or lean mass when paired with resistance training. It is not a substitute for training, food, or recovery; benefits and response vary.',
    uses: 'People who eat little or no meat may have lower muscle creatine stores. A clinician or sports dietitian can help assess whether supplementation fits an individual goal.',
    intake: [
      'No RDA or AI has been established for creatine.',
      'No tolerable upper intake level (UL) has been established.',
    ],
    intakeNote:
      'Research protocols are not dietary reference intakes or universal dosing advice. Avoid loading or long-term use without qualified guidance, especially for minors or people with kidney concerns.',
    foodSources: 'Red meat and seafood contain creatine; the body also makes it.',
    cautions: [
      'Possible water-weight increase and gastrointestinal discomfort.',
      'Products may be contaminated or mislabeled; choose independently tested products when appropriate.',
      'Not enough evidence to recommend routine use for children or adolescents.',
    ],
    interactions:
      'Tell a clinician about medicines or other supplements. Kidney disease, pregnancy, and medicines affecting kidney function warrant individualized advice.',
    sources: [
      { label: 'NIH ODS: Exercise and Athletic Performance', url: ods('ExerciseAndAthleticPerformance') },
      {
        label: 'International Society of Sports Nutrition position stand',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049/',
      },
    ],
  },
  {
    id: 'whey',
    name: 'Whey protein',
    group: 'Protein',
    summary:
      'Whey is a milk-derived protein containing all essential amino acids. Protein powders are convenient foods, not a requirement for fitness.',
    evidence:
      'Adequate total dietary protein supports tissue maintenance and repair. Supplements can help fill a food-access or convenience gap, but added benefit depends on total intake and training; more is not automatically better.',
    uses: 'May be convenient when dietary protein is difficult to obtain. People with milk allergy should avoid whey; lactose tolerance varies by product.',
    intake: [
      'Adults: protein RDA is 0.8 g/kg body weight/day.',
      'No separate RDA, AI, or UL exists for whey protein as a supplement.',
      'Needs vary with age, health, pregnancy, activity, and clinical circumstances.',
    ],
    intakeNote:
      'The RDA applies to total protein from all foods and drinks, not a whey dose or athletic prescription. Higher therapeutic or sports targets should be individualized.',
    foodSources: 'Milk, yogurt, cheese, eggs, legumes, soy foods, fish, meat, nuts, and seeds provide protein.',
    cautions: [
      'Possible bloating or gastrointestinal symptoms; lactose-free isolates may still contain milk proteins.',
      'Check added stimulants, sweeteners, allergens, and third-party quality testing.',
      'People with kidney disease should seek individualized protein advice.',
    ],
    interactions:
      'Check with a pharmacist if using medicines with food or protein-related restrictions. Milk allergy is a reason to avoid whey.',
    sources: [
      { label: 'NIH ODS: Exercise and Athletic Performance', url: ods('ExerciseAndAthleticPerformance') },
      {
        label: 'National Academies: Dietary Reference Intakes for Protein',
        url: 'https://nap.nationalacademies.org/catalog/10490/dietary-reference-intakes-for-energy-carbohydrate-fiber-fat-fatty-acids-cholesterol-protein-and-amino-acids',
      },
    ],
  },
  {
    id: 'vitamin-d',
    name: 'Vitamin D',
    group: 'Vitamin',
    summary:
      'Vitamin D helps the body absorb calcium and supports bone health and other normal functions. Sun exposure, food, supplements, age, and health all affect status.',
    evidence:
      'Treating deficiency is important for bone health. For otherwise healthy people, supplementation beyond recommended intake is not proven to prevent every chronic disease; testing and treatment decisions are individualized.',
    uses: 'People with limited sun exposure, malabsorption, certain medical conditions, or documented low levels may need clinician-guided assessment.',
    intake: [
      'RDA: 10 mcg (400 IU)/day for infants 0–12 months (AI); 15 mcg (600 IU)/day ages 1–70, including pregnancy and lactation; 20 mcg (800 IU)/day adults over 70.',
      'UL: 25 mcg/day ages 0–6 months; 38 mcg ages 7–12 months; 63 mcg ages 1–3 years; 75 mcg ages 4–8; 100 mcg (4,000 IU) ages 9+ including adults.',
    ],
    intakeNote:
      'RDA/AI are total daily intake references; UL is a ceiling for routine total intake, not a target. Clinicians may prescribe different short-term treatment doses for deficiency.',
    foodSources: 'Fatty fish, egg yolks, and fortified milk or plant beverages and cereals.',
    cautions: [
      'Excess can cause high blood calcium, nausea, weakness, kidney problems, or abnormal heart rhythm.',
      'Avoid high-dose use without medical supervision; extra care is needed with kidney disease, hyperparathyroidism, or granulomatous disease.',
    ],
    interactions:
      'May interact with or be affected by orlistat, steroids, thiazide diuretics, and some cholesterol-lowering medicines. Ask a clinician or pharmacist.',
    sources: [
      { label: 'NIH ODS: Vitamin D fact sheet', url: ods('VitaminD') },
      { label: 'National Academies: Vitamin D reference values', url: 'https://nap.nationalacademies.org/read/13050/chapter/8' },
    ],
  },
  {
    id: 'b12',
    name: 'Vitamin B12',
    group: 'Vitamin',
    summary:
      'Vitamin B12 supports red blood cell formation and nervous system function. It occurs naturally mainly in animal foods and is added to some fortified foods.',
    evidence:
      'Supplementation corrects or prevents deficiency in people with inadequate intake or absorption. It has not been shown to boost energy or performance in people with adequate B12 status.',
    uses: 'Vegans, some older adults, people with pernicious anemia or gastrointestinal conditions, and users of certain medicines may be at higher risk of low status.',
    intake: [
      'RDA: 2.4 mcg/day for adults; 2.6 mcg/day during pregnancy; 2.8 mcg/day during lactation.',
      'Child RDAs: 0.9 mcg ages 1–3; 1.2 mcg ages 4–8; 1.8 mcg ages 9–13; 2.4 mcg ages 14–18.',
      'No UL has been established for vitamin B12.',
    ],
    intakeNote:
      'A high-dose tablet is not automatically better. Absorption and the right treatment depend on the cause of low B12; diagnosed deficiency needs medical care.',
    foodSources: 'Fish, meat, poultry, eggs, milk, and fortified breakfast cereals or nutritional yeast.',
    cautions: [
      'Generally considered low risk at usual amounts, but do not self-treat persistent fatigue, numbness, or anemia symptoms.',
      'Some forms may trigger reactions in people with cobalt sensitivity.',
    ],
    interactions:
      'Metformin and acid-reducing medicines can reduce B12 status over time. Chloramphenicol may affect response in some people; discuss medicines with a clinician.',
    sources: [
      { label: 'NIH ODS: Vitamin B12 fact sheet', url: ods('VitaminB12') },
      { label: 'NIH ODS: Nutrient recommendations', url: 'https://ods.od.nih.gov/HealthInformation/nutrientrecommendations.aspx' },
    ],
  },
  {
    id: 'omega-3',
    name: 'Omega-3 fatty acids',
    group: 'Fatty acids',
    summary:
      'Omega-3s include ALA from plants and EPA/DHA found mainly in seafood. Prescription products and over-the-counter fish oils are not interchangeable.',
    evidence:
      'Eating fish as part of a balanced diet is supported. Supplements lower triglycerides at prescription-level doses under medical care, but evidence for preventing cardiovascular events with routine low-dose supplements is mixed and depends on population and formulation.',
    uses: 'People who do not eat fish may consider dietary options with a clinician, especially during pregnancy. Decisions about high triglycerides belong with a prescriber.',
    intake: [
      'AI for ALA: 1.6 g/day adult men and 1.1 g/day adult women; pregnancy 1.4 g/day; lactation 1.3 g/day.',
      'No RDA or AI has been established for EPA/DHA, and no U.S. UL has been set for omega-3s.',
    ],
    intakeNote:
      'The ALA AI is not a fish-oil dose and does not establish an EPA/DHA supplement target. Prescription doses for high triglycerides require medical supervision.',
    foodSources: 'ALA: flax, chia, walnuts, and canola/soy oils. EPA/DHA: salmon, sardines, trout, and other oily fish.',
    cautions: [
      'Fishy aftertaste and gastrointestinal effects can occur.',
      'High-dose products may increase bleeding time and some trials found a small increase in atrial fibrillation risk in people with cardiovascular disease or high risk.',
    ],
    interactions:
      'Consult a clinician before combining high-dose products with anticoagulants or antiplatelet drugs. Check allergy and product source.',
    sources: [
      { label: 'NIH ODS: Omega-3 fatty acids', url: ods('Omega3FattyAcids') },
      { label: 'NCCIH: Omega-3 supplements', url: 'https://www.nccih.nih.gov/health/omega-3-supplements-what-you-need-to-know' },
    ],
  },
  {
    id: 'magnesium',
    name: 'Magnesium',
    group: 'Mineral',
    summary: 'Magnesium is involved in muscle and nerve function, blood glucose regulation, and many enzyme reactions.',
    evidence:
      'Correcting deficiency is beneficial. Evidence does not support magnesium supplements as a universal fix for cramps, sleep, or exercise performance in people with adequate intake.',
    uses: 'People with gastrointestinal disorders, alcohol dependence, type 2 diabetes, or certain medication use may be at risk of low status.',
    intake: [
      'RDA: 400–420 mg/day for adult men and 310–320 mg/day for adult women; pregnancy 350–360 mg/day.',
      'UL from supplements and medicines only: 65 mg/day ages 1–3; 110 mg ages 4–8; 350 mg ages 9+ including adults. No UL is established for infants.',
      'This magnesium UL does not include magnesium naturally present in food.',
    ],
    intakeNote:
      'RDA is total intake from food and supplements. The supplemental UL is not a recommended dose; medically supervised treatment may differ.',
    foodSources: 'Nuts, seeds, legumes, whole grains, leafy greens, and fortified foods.',
    cautions: [
      'Supplemental magnesium can cause diarrhea, nausea, and abdominal cramping.',
      'Very high doses can cause toxicity, especially with impaired kidney function.',
    ],
    interactions:
      'Can reduce absorption of some antibiotics and oral bisphosphonates. Diuretics and long-term proton pump inhibitors can alter magnesium status. Separate timing only with professional advice.',
    sources: [
      { label: 'NIH ODS: Magnesium fact sheet', url: ods('Magnesium') },
      { label: 'National Academies: Magnesium reference values', url: 'https://nap.nationalacademies.org/read/5776/chapter/8' },
    ],
  },
  {
    id: 'zinc',
    name: 'Zinc',
    group: 'Mineral',
    summary: 'Zinc is an essential mineral involved in immune function, wound healing, growth, and taste and smell.',
    evidence:
      'Zinc lozenges may modestly shorten a common cold when started early in some studies, but evidence varies by formulation. Routine supplementation does not prevent illness in people who get enough zinc.',
    uses: 'People with restricted diets, malabsorption, or certain gastrointestinal conditions may be at higher risk of inadequate zinc.',
    intake: [
      'RDA: 11 mg/day adult men and 8 mg/day adult women; pregnancy 11 mg/day; lactation 12 mg/day. Children: 3 mg ages 1–3; 5 mg ages 4–8; 8 mg ages 9–13; 11 mg ages 14–18.',
      'UL from all sources: 4 mg/day ages 0–6 months; 5 mg ages 7–12 months; 7 mg ages 1–3; 12 mg ages 4–8; 23 mg ages 9–13; 34 mg ages 14–18; 40 mg adults.',
    ],
    intakeNote: 'The RDA includes all sources. The UL is not a target; prolonged high intake can impair copper status and immune function.',
    foodSources: 'Oysters, meat, seafood, dairy, beans, nuts, and fortified cereals. Zinc from plant foods may be less bioavailable.',
    cautions: [
      'High doses can cause nausea and vomiting.',
      'Taking 50 mg/day or more for weeks can interfere with copper absorption and can reduce immune function and HDL cholesterol.',
      'Nasal zinc products have been linked to loss of smell; avoid intranasal zinc.',
    ],
    interactions:
      'Can interfere with quinolone and tetracycline antibiotics and penicillamine. Some diuretics affect zinc status; ask a pharmacist about timing.',
    sources: [
      { label: 'NIH ODS: Zinc fact sheet', url: ods('Zinc') },
      { label: 'NIH ODS: Zinc reference tables', url: 'https://ods.od.nih.gov/HealthInformation/nutrientrecommendations.aspx' },
    ],
  },
  {
    id: 'electrolytes',
    name: 'Electrolytes',
    group: 'Hydration',
    summary:
      'Electrolytes such as sodium, potassium, chloride, and magnesium help regulate fluid balance and nerve and muscle function. Products vary widely.',
    evidence:
      'Water is usually sufficient for everyday activity. Electrolyte replacement may be useful during prolonged vigorous exercise, heavy sweating, heat exposure, or fluid loss, but needs depend on context and health.',
    uses: 'People exercising for long periods in heat or losing substantial fluid may need an individualized replacement plan. Oral rehydration solutions are formulated for illness-related dehydration and are not the same as sports drinks.',
    intake: [
      'No single RDA, AI, or UL exists for “electrolytes” as a category; each mineral has its own reference values.',
      'For adults, sodium AI is 1,500 mg/day and the chronic disease risk reduction level is 2,300 mg/day; this is not a UL.',
      'Potassium AI is 3,400 mg/day for adult men and 2,600 mg/day for adult women.',
    ],
    intakeNote:
      'These values are dietary planning references, not a sports drink prescription. People with kidney, heart, blood pressure, or endocrine conditions may need specific limits or replacement advice.',
    foodSources: 'Sodium and chloride in foods and salt; potassium in beans, potatoes, fruit, vegetables, and dairy; magnesium in nuts, seeds, and greens.',
    cautions: [
      'Sports drinks can contain substantial sodium or added sugar; routine use may be unnecessary.',
      'Potassium supplements or salt substitutes can cause dangerous hyperkalemia in susceptible people. Avoid self-prescribing electrolyte pills.',
    ],
    interactions:
      'Potassium interacts with ACE inhibitors, ARBs, potassium-sparing diuretics, and some kidney medicines. Sodium and fluid advice may be prescribed for heart or kidney disease.',
    sources: [
      { label: 'National Academies: Sodium and potassium reference values', url: 'https://nap.nationalacademies.org/read/25353/chapter/2' },
      { label: 'MedlinePlus: Fluid and electrolyte balance', url: 'https://medlineplus.gov/fluidandelectrolytebalance.html' },
      { label: 'NIH ODS: Potassium fact sheet', url: ods('Potassium') },
    ],
  },
  {
    id: 'calcium',
    name: 'Calcium',
    group: 'Mineral',
    summary: 'Calcium is needed for bone structure, muscle contraction, nerve signaling, and other normal functions. Most adults can meet needs through food.',
    evidence:
      'Adequate calcium supports bone health, but supplements do not reliably prevent fractures for every population. Supplement only to fill a dietary gap or for a diagnosed indication under professional guidance.',
    uses: 'People with low dietary intake, some food allergies or restrictions, or specific bone-health conditions may benefit from an individualized intake assessment.',
    intake: [
      'RDA: 700 mg/day ages 1–3; 1,000 mg ages 4–8; 1,300 mg ages 9–18; 1,000 mg ages 19–50; 1,200 mg women 51–70 and all adults over 70. Pregnancy/lactation: 1,000 mg adults and 1,300 mg adolescents.',
      'UL: 2,500 mg/day ages 1–8 and adults 19–50; 3,000 mg ages 9–18; 2,000 mg adults 51+. Infant ULs are 1,000 mg through 6 months and 1,500 mg ages 7–12 months.',
    ],
    intakeNote:
      'RDA and UL refer to total calcium from food, beverages, and supplements. A supplement amount, if needed, should account for dietary intake and medicine timing.',
    foodSources: 'Milk, yogurt, cheese, fortified plant beverages, calcium-set tofu, canned fish with bones, and some greens.',
    cautions: [
      'Supplements can cause gas, bloating, or constipation.',
      'High supplemental intake may raise kidney stone risk in some people; food calcium is generally preferred.',
      'Kidney disease and parathyroid disorders need clinician-guided advice.',
    ],
    interactions:
      'Can reduce absorption of levothyroxine, some antibiotics, and bisphosphonates. Calcium can interact with dolutegravir and may affect iron absorption; ask a pharmacist about spacing.',
    sources: [
      { label: 'NIH ODS: Calcium fact sheet', url: ods('Calcium') },
      { label: 'National Academies: Calcium reference values', url: 'https://nap.nationalacademies.org/read/13050/chapter/24' },
    ],
  },
];
