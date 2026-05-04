export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "C#", "SQL"],
    },
    {
      category: "Frontend",
      skills: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "Vercel", "Node.js"],
    },
    {
      category: "Specialties",
      skills: ["Full-stack development", "UI/UX implementation", "Startup leadership"],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {skillCategories.map((group) => (
        <div key={group.category} className="rounded-md bg-slate-800/50 p-4 shadow-sm ring-1 ring-white/10">
          <h3 className="text-sm font-semibold text-slate-200">{group.category}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <li key={skill}>
                <span className="inline-flex items-center rounded-md bg-teal-400/10 px-2 py-1 text-xs font-medium text-teal-300 ring-1 ring-inset ring-teal-400/20">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
