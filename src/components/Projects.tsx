export default function Projects() {
  return (
    <div>
      <ol className="group/list">
        {/* ProjectBuddy AI */}
        <li className="mb-12">
          <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
            <div className="z-10 sm:order-2 sm:col-span-6">
              <h3>
                <a
                  className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                  href="https://project-buddy-ai.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                  <span>ProjectBuddy AI</span>
                </a>
              </h3>
              <p className="mt-2 text-sm leading-normal text-slate-400">
                An autonomous agentic system designed to streamline project management. It acts as an intelligent assistant, automating routine tasks and providing actionable insights.
              </p>
              <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">React</div></li>
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Next.js</div></li>
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">TypeScript</div></li>
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Tailwind CSS</div></li>
              </ul>
            </div>
            <div className="z-10 sm:order-1 sm:col-span-2">
               <div className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1 bg-slate-800 h-20 w-full flex items-center justify-center text-slate-500 font-mono text-xs">
                <img src="/Buddy.png" alt="ProjectBuddy AI" />
               </div>
            </div>
          </div>
        </li>

        {/* Biometric Attendance System */}
        <li className="mb-12">
          <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
            <div className="z-10 sm:order-2 sm:col-span-6">
              <h3>
                <a
                  className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                  href="https://github.com/OEIO-com/bas-frontend"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                  <span>Biometric Attendance System (BAS)</span>
                </a>
              </h3>
              <p className="mt-2 text-sm leading-normal text-slate-400">
                A robust hardware and software integration aimed at solving attendance fraud in universities. Leverages biometric data for secure and accurate attendance tracking.
              </p>
              <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Firebase</div></li>
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Node.js</div></li>
                <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">TypeScript</div></li>
              </ul>
            </div>
             <div className="z-10 sm:order-1 sm:col-span-2">
                <div className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1 bg-slate-800 h-20 w-full flex items-center justify-center text-slate-500 font-mono text-xs">
                <img src="/BAS.png" alt="" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}
