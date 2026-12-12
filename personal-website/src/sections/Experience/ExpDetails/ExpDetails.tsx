type ExpDetailsProps = {
  job: { title: string; company: string; duration: string; details: string[] };
};

const ExpDetails: React.FC<ExpDetailsProps> = ({ job }) => (
  <div className="relative pl-4 sm:pl-6 md:pl-8 pb-8">
    <span aria-hidden="true" className="absolute -left-[7px] top-7 h-3 w-3 rounded-full bg-rose-400 ring-4 ring-slate-900" />
    <details className="surface-card rounded-xl group" open={job.company === "Ross Video"}>
      <summary className="cursor-pointer p-4 sm:p-5 md:p-6 rounded-xl list-none">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-rose-500">{job.company}</h2>
            <p className="text-gray-200 mt-1">{job.title}</p>
            <p className="font-robotoMono text-xs md:text-sm text-slate-400 mt-3">{job.duration}</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 shrink-0 text-rose-300 transition-transform duration-200 group-open:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
        </div>
        <span className="inline-block mt-4 text-xs font-robotoMono text-slate-400 group-open:hidden">View highlights</span>
        <span className="hidden mt-4 text-xs font-robotoMono text-slate-400 group-open:inline-block">Hide highlights</span>
      </summary>
      <ul className="list-disc ml-8 mr-4 md:ml-11 md:mr-6 pb-6 space-y-3 text-sm md:text-base text-gray-300 leading-relaxed marker:text-rose-400">
        {job.details.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </details>
  </div>
);

export default ExpDetails;
