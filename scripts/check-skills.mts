import { SKILL_CONSTELLATIONS, validateSkillContent } from "../src/content/skills.ts";
import { PROJECTS } from "../src/content/projects.ts";

const errors = validateSkillContent(SKILL_CONSTELLATIONS, PROJECTS.map((project) => project.slug));

if (errors.length) {
  console.error(`Skills content has ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const visibleGroups = SKILL_CONSTELLATIONS.groups.filter((group) => group.visible).length;
  const visibleSkills = SKILL_CONSTELLATIONS.nodes.filter((node) => node.visible).length;
  console.log(`Skills content valid: ${visibleGroups} groups, ${visibleSkills} visible skills.`);
}
