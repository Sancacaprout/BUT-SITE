export type CourseDomain =
  | "fondations"
  | "developpement"
  | "systemes"
  | "donnees"
  | "web"
  | "reseaux"
  | "ux"
  | "cyber"
  | "sae";

export type CourseLevel = "debutant" | "intermediaire" | "avance";

export type CourseSectionKind = "lesson" | "example" | "warning" | "lab" | "summary";

export type CourseSection = {
  id: string;
  title: string;
  kind: CourseSectionKind;
  content: string;
  code?: string;
  visualHint?: string;
  keyTakeaways?: string[];
};

export type CourseExercise = {
  id: string;
  courseId: string;
  title: string;
  difficulty: "facile" | "moyen" | "difficile" | "bonus";
  estimatedMinutes: number;
  skills: string[];
  statement: string;
  context?: string;
  expectedWork?: string[];
  frequentMistakes: string[];
  hints: string[];
  correctionId: string;
  labMode?: "none" | "terminal" | "python" | "code" | "sql" | "quiz";
};

export type CourseQuizQuestion = {
  id: string;
  question: string;
  choices: string[];
  answer: number;
  explanation: string;
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  domain: CourseDomain;
  level: CourseLevel;
  estimatedMinutes: number;
  prerequisites: string[];
  objectives: string[];
  skills: string[];
  relatedSae?: string[];
  sections: CourseSection[];
  exercises: CourseExercise[];
  quiz: CourseQuizQuestion[];
  recap: string[];
  revisionCardIds: string[];
  legacyWeekIds?: string[];
  recommended?: boolean;
};

export type TrainingProject = {
  brief: string;
  steps: string[];
  deliverables: string[];
  successCriteria: string[];
  frequentTraps: string[];
  bonus: string[];
};

export type SaeCase = {
  id: string;
  slug: string;
  title: string;
  sourceInspiration: string;
  semester: "S1" | "S2" | "general";
  domains: CourseDomain[];
  summary: string;
  skills: string[];
  recommendedCourses: string[];
  trainingProject: TrainingProject;
};
