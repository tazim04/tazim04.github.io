import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

const Socials = ({ inline = false }: { inline?: boolean }) => {
  return (
    <div className={inline ? "border-t border-slate-700/70 pt-5" : "fixed bottom-10 md:right-5 right-1 z-50"}>
      <div className={inline ? "flex flex-wrap items-center gap-2" : "flex flex-col items-end"}>
        {/* GitHub */}
        <a
          aria-label="GitHub profile"
          href="https://github.com/tazim04"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="transition-all ease-in-out hover:bg-gray-100 hover:bg-opacity-10 p-3 rounded-full">
            <GitHubIcon />
          </div>
        </a>

        {/* LinkedIn */}
        <a
          aria-label="LinkedIn profile"
          href="https://www.linkedin.com/in/tazim-khan/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="transition-all ease-in-out hover:bg-gray-100 hover:bg-opacity-10 p-3 rounded-full">
            <LinkedInIcon />
          </div>
        </a>

        {/* Instagram */}
        <div className={inline ? "group flex flex-row-reverse items-center gap-2" : "group flex items-center md:space-x-2"}>
          {/* Tooltip text */}
          <span className={inline ? "text-xs text-gray-300" : "text-gray-300 md:text-sm text-xs font-semibold opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity ease-in-out"}>
            {inline ? <><span aria-hidden="true">{"<-"}</span> My art</> : <>Check out my art! <span aria-hidden="true">{"->"}</span></>}
          </span>
          {/* Instagram Icon */}
          <a
            aria-label="Instagram art page"
            href="https://www.instagram.com/te3kayart/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="transition-all ease-in-out hover:bg-gray-100 hover:bg-opacity-10 p-3 rounded-full">
              <InstagramIcon />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Socials;
