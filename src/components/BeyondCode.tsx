export default function BeyondCode() {
  const hobbies = [
    {
      name: "Basketball",
      description: "Whether playing a pick-up game or following the NBA, I love the teamwork, strategy, and fast pace of the sport.",
      icon: "🏀"
    },
    {
      name: "Anime",
      description: "A huge fan of the storytelling, diverse worlds, and stunning animation found in anime.",
      icon: "📺"
    },
    {
      name: "Saxophone",
      description: "Playing the saxophone provides a creative outlet and a completely different way to express myself outside of logic and code.",
      icon: "🎷"
    }
  ];

  return (
    <div className="space-y-6">
      <p className="text-slate-400">
        When I&apos;m not architecting systems or pushing pixels, you can usually find me engaging in one of my other passions.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {hobbies.map((hobby) => (
          <div key={hobby.name} className="flex flex-col rounded-lg bg-slate-800/30 p-4 transition-colors hover:bg-slate-800/50">
            <div className="mb-2 text-3xl">{hobby.icon}</div>
            <h3 className="mb-1 text-sm font-semibold text-slate-200">{hobby.name}</h3>
            <p className="text-xs text-slate-400">{hobby.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
