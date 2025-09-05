import React, { useState } from "react";
import Datepicker from "react-tailwindcss-datepicker";

const Reservation = () => {
  let dateReservation = [
    {
      id: 1,
      startDateReserve: "2024-06-11",
      endDateReserve: "2024-06-16",
      /*  date: {
        startDateReserve: "2024-06-11",
        endDateReserve: "2024-06-16",
      }, */
    },
    {
      id: 2,
      startDateReserve: "2024-08-18",
      endDateReserve: "2024-08-28",
      /*   date: {
        startDateReserve: "2024-08-18",
        endDateReserve: "2024-08-28",
      }, */
    },
  ];

  const [myDate, setMyDate] = useState({
    startDate: null,
    endDate: null,
  });

  const handleNewDate = (newValue) => {
    setMyDate(newValue);
    //console.log("newValueReserve:", newValue);
  };
  const obj = myDate;
  const reserve = dateReservation;

  localStorage.setItem("newDateReserve", JSON.stringify(obj));
  localStorage.setItem("Reserve", JSON.stringify(reserve));
  /*  console.log("newDateReserve", obj);
  console.log("Reserve", reserve); */

  const newReserve = Object.values(obj);
  console.log(newReserve);

  const Reserve = Object.values(reserve);
  console.log("Reserve", Reserve);

  if (newReserve === Reserve) {
    console.log("Zauzeto");
  } else {
    console.log("Slobodno");
  }

  return (
    <div class="p-9" onSubmit={handleNewDate}>
      <h1 class="text-center font-JosefinSansRegular text-xl sm:text-3xl text-[#333]">
        Proverite dostupnost apartmana preko naseg sajta...budite slobodni da
        nas kontaktirate
      </h1>
      <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700" />
      <div class=" text-center  font-JosefinSansRegular text-base sm:text-xl text-[#333] p-5">
        Izaberite datum i sistem ce Vam reci da li je apartman dostupan.
        HVALA!!!!
      </div>
      <div class="sm:w-1/3 w-full mx-auto border-2 border-[#dba493] rounded-lg z-50">
        <Datepicker
          onChange={handleNewDate}
          primaryColor={"lime"}
          value={myDate}
        ></Datepicker>
      </div>
      <div class="flex flex-col items-center p-4">
        <button
          class="text-white bg-[#dba493] hover:bg-[#333] focus:bg-[#333] font-medium rounded-full text-base px-8 py-4 "
          type="submit"
        >
          Proveri dostupnost
        </button>
      </div>
    </div>
  );
};
export default Reservation;
