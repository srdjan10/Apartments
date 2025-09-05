import { useState } from "react";
import logo from "../picture/logoVTL.png";

const MainLayout = ({ children }) => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const myDate = new Date().getFullYear();
  let Links = [
    { name: "O nama", link: "/" },
    { name: "Rezervacije", link: "/Reservation" },
    { name: "Galerija", link: "/Gallery" },
    { name: "Kontakt", link: "/Contact" },
  ];

  return (
    <>
      <header class="shadow-md font-sans tracking-wide relative">
        <section class="py-2 bg-[#dba493] text-white font-JosefinSansRegular">
          <p class="text-base flex flex-col items-center md:flex-row ">
            <strong class="mx-3">Adresa:</strong>
            Krfska 59 Zlatibor
            <strong class="mx-3">Kontakt:</strong>
            <a href="tel:0642429669">064/242-96-69</a>
            <strong class="mx-3">Email:</strong>
            <a href="mailto:srdjanilic10@gmail.com">srdjanilic10@gmail.com</a>
          </p>
        </section>
        <div class="font-JosefinSansRegular flex flex-wrap items-center justify-between gap-4 px-10 py-4 bg-white min-h-[70px]">
          <a href="/">
            <img src={logo} alt="logo" class="w-36 lg:w-60 rounded-e-full" />
          </a>
          <nav>
            <section className="MOBILE-MENU flex lg:hidden">
              <div
                className="HAMBURGER-ICON space-y-2"
                onClick={() => setIsNavOpen((prev) => !prev)}
              >
                <span className="block h-0.5 w-8 animate-pulse bg-[#dba493]"></span>
                <span className="block h-0.5 w-8 animate-pulse bg-gray-600"></span>
                <span className="block h-0.5 w-8 animate-pulse bg-[#dba493]"></span>
              </div>

              <div className={isNavOpen ? "showMenuNav" : "hideMenuNav"}>
                <div
                  className="absolute top-0 right-0 px-8 py-8"
                  onClick={() => setIsNavOpen(false)}
                >
                  <svg
                    className="h-8 w-8 text-gray-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </div>
                <ul className="font-JosefinSansRegular flex flex-col items-center justify-between min-h-[250px]">
                  {Links.map((item) => (
                    <li className="md:ml-8 md:my-0 my-7 font-semibold">
                      <a
                        href={item.link}
                        class="border-b border-gray-400 my-8 uppercase hover:text-[#dba493] text-[#333] block font-bold text-lg"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <ul class="DESKTOP-MENU hidden space-x-4 lg:flex">
              {Links.map((item) => (
                <li className="md:ml-8 md:my-0 my-7 font-semibold">
                  <a
                    href={item.link}
                    class="hover:text-[#dba493] text-[#333] block font-bold text-lg"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <style>{`
      .hideMenuNav {
        display: none;
      }
      .showMenuNav {
        display: block;
        position: absolute;
        width: 100%;
        height: 100vh;
        top: 0;
        left: 0;
        background: white;
        z-index: 10;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        align-items: center;
      }
    `}</style>
      </header>
      <main>{children}</main>
      <footer class="font-JosefinSansRegular flex flex-wrap items-center justify-between gap-4 px-4 py-4 bg-white min-h-[70px]">
        <div class="w-full max-w-screen-xl mx-auto p-4 md:py-8">
          <div class="sm:flex sm:items-center sm:justify-between">
            <a
              href="/"
              class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
            >
              <img src={logo} class="h-12 rounded-e-full" alt="VTL" />
              <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                APARTMAN VTL
              </span>
            </a>
            <ul class="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400"></ul>
          </div>
          <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
          <span class="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © {myDate}{" "}
            <a href="#" class="hover:underline">
              VTLDevelopment
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  );
};
export default MainLayout;
