import { PROFILE, EXPERIENCES, PROJECTS, SKILLS, EDUCATIONS, ACHIEVEMENTS } from "./resume";

/**
 * Offline answers for the Digital Twin chat.
 * Used when the AI API is unreachable (no key set, quota used up, local dev),
 * so visitors still get a useful reply instead of an error.
 */
export function localAnswer(question: string): string {
  try {
    return answer(question).replace(/\*\*/g, "");
  } catch {
    return `I'm Shivam's digital twin — my AI link is offline right now. Reach the real me at ${PROFILE.email}.`;
  }
}

function answer(question: string): string {
  const q = question.toLowerCase();
  const has = (...words: string[]) => words.some(w => q.includes(w));

  // A specific project by name
  const project = PROJECTS.find(p =>
    q.includes(p.title.toLowerCase()) || q.includes(p.id.toLowerCase().replace(/-/g, " ")),
  );
  if (project) {
    const pts = ((project as any).points as string[] | undefined) ?? [];
    const stack = ((project as any).stack as string[] | undefined) ?? [];
    return [
      `**${project.title}** — ${String(project.blurb || "").replace(/\.$/, "")}.`,
      pts.map(p => `• ${p}`).join("\n"),
      stack.length ? `Stack: ${stack.join(", ")}.` : "",
      (project as any).github ? `Code: ${(project as any).github}` : "",
    ].filter(Boolean).join("\n\n");
  }

  // A specific company
  const exp = EXPERIENCES.find(e => q.includes(e.company.toLowerCase().split(" ")[0]));
  if (exp) {
    return `At **${exp.company}** (${exp.year}) I worked as ${exp.role}.\n\n${(exp.points ?? []).map(p => `• ${p}`).join("\n")}\n\nStack: ${exp.stack.join(", ")}.`;
  }

  if (has("contact", "email", "reach", "hire", "linkedin", "github", "phone")) {
    return `You can reach me at ${PROFILE.email}.\nLinkedIn: ${PROFILE.linkedin}\nGitHub: ${PROFILE.github}`;
  }
  if (has("intern", "job", "open to", "available", "work with", "collab")) {
    return `Yes — I'm ${PROFILE.status}. Drop me a line at ${PROFILE.email}.`;
  }
  if (has("experience", "worked", "work history", "company", "companies")) {
    return EXPERIENCES.map(e => `• **${e.role}** — ${e.company} (${e.year})`).join("\n");
  }
  if (has("project", "built", "build", "portfolio")) {
    return `Some things I've built:\n${PROJECTS.slice(0, 8).map(p => `• **${p.title}** — ${p.blurb}`).join("\n")}\n\nAsk me about any of them by name.`;
  }
  if (has("ml", "machine learning", "ai", "deep learning", "vision", "pytorch", "tensorflow")) {
    return `My ML stack: ${SKILLS.ml.join(", ")}. I focus on ${SKILLS.interests.slice(0, 3).join(", ")} and computer vision.`;
  }
  if (has("skill", "stack", "tech", "language", "framework", "tools")) {
    return [
      `Languages: ${SKILLS.languages.join(", ")}`,
      `Web: ${SKILLS.web.join(", ")}`,
      `Mobile: ${SKILLS.mobile.join(", ")}`,
      `ML: ${SKILLS.ml.join(", ")}`,
      `Cloud: ${SKILLS.cloud.join(", ")}`,
    ].join("\n");
  }
  if (has("study", "college", "education", "degree", "university", "cgpa", "school")) {
    return EDUCATIONS.map(e => `• ${e.degree} — ${e.school} (${e.period}, ${e.score})`).join("\n");
  }
  if (has("achievement", "hackathon", "award", "won")) {
    return ACHIEVEMENTS.map(a => `• ${a}`).join("\n");
  }
  if (has("where", "location", "based", "live")) {
    return `I'm based in ${PROFILE.location}.`;
  }

  return `${PROFILE.summary}\n\nAsk me about my projects, experience, skills, or how to get in touch.`;
}
