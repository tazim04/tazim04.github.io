import ExpDetails from "./ExpDetails/ExpDetails";

const Experience = () => {
const exps = [
  {
    title: "Software Engineer Intern",
    company: "Ross Video",
    duration: "Sept. 2026 – Present",
    details: [
      "Delivered Carbonite video switcher support for the Ross Platform Manager (RPM) 3.16.0 release, reducing device page-rendering latency by 80% and restoring 20+ previously non-rendering device pages through Java XML processing and React rendering.",
      "Implemented Carbonite log export and upgrade file uploads in RPM with Java and React for diagnostics and maintenance support.",
      "Reduced repeat navigation to pages on connected RPM devices from 5+ clicks to 1 by implementing user-defined shortcuts in the Carbonite interface.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Ciena",
    duration: "May 2026 – Aug. 2026",
    details: [
      "Reduced manual failure triage by 40% across 500+ automation runs by building a FastAPI and React dashboard that surfaced TestRail failures and streamlined Jira issue tracking.",
      "Automated end-to-end Time of Day (TOD) and NTP synchronization verification on the Ciena 6500 optical platform with Python, reducing manual test execution time by 80% across multi-node network scenarios.",
      "Reduced execution time across 20+ network automation workflows by 35%, accelerating validation of Ciena’s 6500 optical networking platform.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Natural Resources Canada",
    duration: "May 2025 – Apr. 2026",
    details: [
      "Reduced GeoAI workflow tracing time by 40% by building a Python orchestration service that initializes production tracking and triggers downstream services.",
      "Processed 1000+ images in under 60 seconds by building a production Python microservice for geospatial extraction and flatfile generation with PostGIS and AWS S3.",
      "Standardized dependency management across 20+ microservices by refactoring Docker and GitLab CI/CD workflows for automated internal Python package publishing.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Canada Revenue Agency",
    duration: "May 2023 – Sept. 2023, Jan. 2024 – Apr. 2024",
    details: [
      "Reduced digital form creation time by 30% by developing 30+ Angular components for an internal developer framework.",
      "Streamlined PDF generation by implementing 20+ Spring Boot APIs for validating and transforming form input data.",
    ],
  },
  {
    title: "Development Team Lead",
    company: "Software Engineering Student Association",
    duration: "Jan. 2025 – Dec. 2025",
    details: [
      "Led a team of 5 developers building a Next.js and TypeScript platform serving 500+ Software Engineering students.",
      "Built backend services with Firebase Auth, Firestore, and Cloud Storage supporting admin workflows.",
    ],
  },
  {
    title: "WebMaster",
    company: "University of Ottawa Health and Fitness Society",
    duration: "Aug. 2024 – May 2025",
    details: [
      "Developed and maintained the UOHFS website using Next.js and Tailwind CSS.",
      "Automated updates for the Events page by integrating Google Calendar API with Next.js server-side rendering, removing the need for manual updates.",
      "Designed a responsive website to meet client requirements.",
    ],
  },
];

  return (
    <div className="min-w-0 2xl:w-1/2 md:w-5/6 relative w-11/12 2xl:left-80 xl:left-20">
      <h1 className="text-right text-2xl">
        <span className="text-rose-500 glow-text">01.</span> Experience
      </h1>

      <hr className="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />

      <div className="border-l border-slate-600/70 ml-2 md:ml-4">
        {exps.map((job) => (
          <div key={job.company} className="[&:last-child>div]:pb-0">
            <ExpDetails job={job} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
