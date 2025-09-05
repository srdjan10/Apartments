import React from "react";
import pic1 from "../picture/apartment/1.jpg";
import pic2 from "../picture/apartment/2.jpg";
import pic3 from "../picture/apartment/3.jpg";
import pic4 from "../picture/apartment/4.jpg";
import pic5 from "../picture/apartment/5.jpg";
import pic6 from "../picture/apartment/6.jpg";
import pic7 from "../picture/apartment/7.jpg";
import pic8 from "../picture/apartment/8.jpg";

const Gallery = () => {
  return (
    <div>
      <h1 class="mt-2 text-2xl md:mt-11 font-medium leading-7 text-center md:text-center md:mb-4 font-JosefinSansRegular">
        Galerija
      </h1>
      <div class="container mx-auto px-5 py-2 lg:px-32 lg:pt-24">
        <div class="-m-1 flex flex-wrap md:-m-2">
          <div class="flex w-1/2 flex-wrap">
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic1}
              />
            </div>
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic2}
              />
            </div>
            <div class="w-full p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic3}
              />
            </div>
          </div>
          <div class="flex w-1/2 flex-wrap">
            <div class="w-full p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic4}
              />
            </div>
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic5}
              />
            </div>
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic6}
              />
            </div>
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic7}
              />
            </div>
            <div class="w-1/2 p-1 md:p-2 rounded-lg overflow-hidden block">
              <img
                alt="gallery"
                class="block h-full w-full rounded-lg object-cover object-center hover:scale-125 ease-in duration-150"
                src={pic8}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Gallery;
