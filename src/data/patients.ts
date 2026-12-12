export type { QualificationOutcome, InterviewQuestion, PatientCase, TrainingScenario } from "./cases/shared";
import { toTrainingScenario, type TrainingScenario } from "./cases/shared";
import { respiratoryPatients } from "./cases/respiratory";
import { pneumococciPatients } from "./cases/pneumococci";
import { kzmPatients } from "./cases/kzm";
import { shinglesPatients } from "./cases/shingles";
import { hpvPatients } from "./cases/hpv";
import { liveVaccinesPatients } from "./cases/live-vaccines";
import { otherPatients } from "./cases/other";
import { pertussisPatients } from "./cases/pertussis";
import { tetanusPostExposurePatients } from "./cases/tetanus-post-exposure";

export const patients: TrainingScenario[] = [respiratoryPatients, pneumococciPatients, kzmPatients, shinglesPatients, hpvPatients, liveVaccinesPatients, otherPatients, pertussisPatients, tetanusPostExposurePatients]
  .flat()
  .sort((a, b) => a.id.localeCompare(b.id))
  .map(toTrainingScenario);
