export interface SupplementSource {
  label: string;
  url: string;
}

export interface Supplement {
  id: string;
  name: string;
  group: string;
  summary: string;
  evidence: string;
  uses: string;
  intake: string[];
  intakeNote: string;
  foodSources: string;
  cautions: string[];
  interactions: string;
  sources: SupplementSource[];
}
