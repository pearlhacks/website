import Link from "next/link";
import HamburgerMenu from "./HamburgerMenu";

interface NavbarProps {
  mode: "landing" | "generic"; // Assuming these two modes
}

export function Navbar({ mode }: NavbarProps) {
  return (
    <>
      <div
        className={`w-full h-full ${mode === "landing" ? "bg-cream text-brown" : "text-pink"} text-md flex flex-row items-center justify-between p-5`}
      >
        <Link className="z-30" href="/">
          <span
            className={`group font-bold font-sans ${
              mode == "landing"
                ? "text-brown hover:text-brown-light"
                : "text-cream hover:text-white"
            } transition ease-in-out pr-2 rounded-lg  flex flex-row items-center space-x-2`}
          >
            <img
              src="/images/PH2026Logo.svg"
              className="w-10 h-10 group-hover:opacity-50"
              alt="Pearl Hacks Logo"
            />
            <h1>Pearl Hacks</h1>
          </span>
        </Link>
        <span className="z-30 flex flex-wrap items-center">
          <span className="hidden sm:flex flex-row space-x-4 mr-[170px]">
            {["About", "Programs", "FAQ", "Resources", "Schedule"]
              .map((link) => (
                <div key={link}>
                  <p className={`${mode === "landing" ? "text-brown hover:text-brown-light" : "text-cream hover:text-white"} transition ease-in-out`}>
                    <Link href={link.toLowerCase()}>{link}</Link>
                  </p>
                </div>
              ))}
          </span>

          {/* MLH's 2027 trust badge embed, as given at mlh.com/brand-guidelines#trust-badge */}
          <a
            id="mlh-trust-badge"
            style={{ display: "block", maxWidth: "100px", minWidth: "60px", position: "fixed", right: "50px", top: 0, width: "10%", zIndex: 10000 }}
            href="https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=white"
            target="_blank"
          >
            <img
              src="https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-white.svg"
              alt="Major League Hacking 2027 Hackathon Season"
              style={{ width: "100%" }}
            />
          </a>

          <HamburgerMenu mode={mode} />
        </span>
      </div>
    </>
  );
}
