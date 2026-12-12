import "./About.css";

const About = () => {
  return (
    <div className="2xl:w-1/2 md:w-5/6 w-11/12 relative 2xl:right-80 md:right-20">
      <h1 className="text-left text-2xl">
        <span className="text-rose-500 glow-text">00.</span> About Me
      </h1>

      <hr className="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />

      <div className="bg-gray-300 bg-opacity-5 rounded-lg md:p-7 p-5 grid md:grid-cols-4 grid-cols-1 md:gap-x-8 gap-y-8 md:gap-y-0">
        <div className="md:border-r border-r-0 md:border-b-0 border-b pb-6 border-gray-500 md:pe-6 pe-0 col-span-3">
          <div className="md:text-base text-sm leading-relaxed">
            Hi, my name is Tazim Khan! I'm a Software Engineering co-op student at the{" "}
            <span className="text-rose-500 font-bold">University of Ottawa</span>,
            with expected graduation in December 2026. I focus on backend
            development, distributed systems, and building reliable software.
            I'm currently a{" "}
            <span className="text-rose-500 font-bold">Software Engineer Intern at Ross Video</span>,
            working with Java, Spring Boot, and React. My previous internships at
            Ciena, Natural Resources Canada, and the Canada Revenue Agency span
            network test automation, geospatial processing, and developer tools.
            <br />
            <br />
            Beyond internships, I led a team of 5 developers at the{" "}
            <span className="text-rose-500 font-bold">Software Engineering Student Association</span>,
            building a platform for 500+ students, and developed the University of
            Ottawa Health and Fitness Society website. I also built{" "}
            <span className="text-rose-500 font-bold">Ottawa CrimeLens</span>, a
            crime analytics platform combining geospatial data, machine learning,
            and an interactive map. I enjoy turning complex problems into useful,
            well-structured systems.
            <br />
            <br />
            <div className="mb-3">My technical skills:</div>
            <ul className="list-disc list-inside grid grid-cols-1 gap-y-1 marker:text-rose-500 text-indent">
              <li>
                <span className="font-bold">Backend:</span> Spring Boot, FastAPI, Flask, Ruby on Rails, Node.js, Express.js
              </li>
              <li>
                <span className="font-bold">Frontend:</span> React, Angular,
                Next.js
              </li>
              <li>
                <span className="font-bold">Languages:</span>{" "}
                Python, Java, JavaScript, TypeScript, Ruby, Kotlin, C++, C#, Rust, SQL
              </li>
              <li>
                <span className="font-bold">Databases:</span> PostgreSQL/PostGIS, Firestore, MongoDB, MySQL
              </li>
              <li>
                <span className="font-bold">Tools:</span> AWS, GCP, Docker, Git, GitLab CI/CD, GitHub Actions
              </li>
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-center md:col-span-1 col-span-full">
          <img
            src="./linkedin.jpg"
            alt="Tazim Khan"
            className="w-full max-w-xs rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
