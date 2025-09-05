import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaStreetView } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      <div class="md:mx-44 mx-4 flex flex-col mt-4 mb-10 md:mb-32 font-JosefinSansRegular">
        {/* kartice */}
        <div class="grid gap-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          <div class="border-2 border-[#dba493] p-3 rounded-lg shadow-xl hover:shadow-2xl h-44">
            <FaStreetView />
            <h1>Adresa</h1>
            <p>
              <a
                href="https://maps.app.goo.gl/ybvT5zoKSmhFMd8QA"
                target="_blank"
                rel="noreferrer"
              >
                Krfska 59, Zlatibor
              </a>
            </p>
          </div>
          <div class="border-2 border-[#dba493] p-3 rounded-lg shadow-xl hover:shadow-2xl h-44">
            <MdEmail />
            <h1>Email</h1>
            <p>srdjanilic10@gmail.com</p>
          </div>
          <div class="border-2 border-[#dba493] p-3 rounded-lg shadow-xl hover:shadow-2xl h-44">
            <FaPhone />
            <h1>Phone </h1>
            <p>064-242-96-69</p>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1614.0445811101533!2d19.69395720386755!3d43.73367092727628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47582f928c916ae3%3A0xeaedfb7b687a6510!2z0JrRgNGE0YHQutCwLCDQl9C70LDRgtC40LHQvtGA!5e1!3m2!1ssr!2srs!4v1717577782230!5m2!1ssr!2srs"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Maps"
          class="rounded-2xl mr-auto ml-auto pt-2 w-full"
        ></iframe>
        {/* Kartice */}
        <div class="px-4 mx-auto max-w-screen-md">
          <h4
            id="contact"
            class="mt-2 text-2xl md:mt-11 font-medium leading-7 text-center md:text-center md:mb-4"
          >
            Kontakt
          </h4>
          <p class="mb-8 font-RalewayRegular  lg:mb-16 font-light text-center text-[#333] dark:text-gray-400 sm:text-xl">
            Budite slobodni kontaktirajte nas za bilo koje informacije za nas
            smestaj...Hvala..
          </p>
          <form class="space-y-8 font-RalewayMedium">
            <div>
              <label
                for="email"
                class="block mb-2 text-sm font-medium text-[#333] dark:text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                class="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
                placeholder="test@test.com"
                required
                name="from_name"
              />
            </div>
            <div>
              <label
                for="subject"
                class="block mb-2 text-sm font-medium text-[#333] dark:text-gray-300"
              >
                Naslov
              </label>
              <input
                type="text"
                id="subject"
                class="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
                placeholder="Upisite naslov..."
                required
                name="to_title"
              />
            </div>
            <div class="sm:col-span-2">
              <label
                for="message"
                class="block mb-2 text-sm font-medium text-[#333] dark:text-gray-400"
              >
                Poruka
              </label>
              <textarea
                required
                id="message"
                rows="6"
                class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                placeholder="Poruka za nas..."
                name="message"
              ></textarea>
            </div>
            <button
              type="submit"
              class="py-3 px-5 text-sm bg-[#dba493] font-medium text-center text-white rounded-lg sm:w-fit"
            >
              Send message
            </button>
          </form>
        </div>
        <div class="flex flex-row gap-2 md:mt-0 ml-auto">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <p>
              <FaInstagram
                size="30px"
                class="transition ease-in-out delay-450 selection:hover:-translate-y-3 hover:scale-110 hover:blur-sm"
              />
            </p>
          </a>
          <a
            href="https://sr-rs.facebook.com/"
            target="_blank"
            rel="noreferrer"
          >
            <p>
              <FaFacebook
                size="30px"
                class="transition ease-in-out delay-450 selection:hover:-translate-y-3 hover:scale-110 rounded-md hover:blur-sm"
              />
            </p>
          </a>
        </div>
      </div>
    </div>
  );
};
export default Contact;
