import React from "react";
import pic1 from "../picture/zlatiborcentar.png";

const Home = () => {
  return (
    <div>
      <div class="bg-[#121212] text-white w-full font-JosefinSansThin">
        <div class="grid md:grid-cols-2 gap-4 items-center md:max-h-[475px] overflow-hidden">
          <div class="p-4">
            <h1 class="sm:text-4xl text-3xl font-bold text-center">
              Dobrodosli
            </h1>
            <p class="mt-4 text-xl text-justify indent-8">
              Zlatibor je planina izuzetne lepote čija su posebna geografska
              svojstva učinila da ova planina bude pravi dragulj zapadne Srbije.
              Pripada grupi Starovlaških planina, odnosno dinarskom planinskom
              masivu, koji se pruža zapadnim i jugozapadnim delovima Srbije.
              Najveći deo ovog područja ima izgled prstrane, zatalasane
              visoravni, prosečne nadmorske visine oko 1000 m, sa najvišim
              vrhovima Tornik (1496 m) i Čigota (1422 m).
            </p>
            <p class="mt-2 text-xl text-justify indent-8">
              Apartman VTL se nalazi u centru Zlatibora, 50m od autobuske
              stanice, u novom, luksuznom, mirnom objektu. Apartman je luksuzno
              opremljen i potpuno nov, ima zasebnu spavaću sobu i veličine je 46
              m2, Apartman ima internet konekciju, kao i kablovsku TV, pogodan
              je za smeštaj do 4 osobe. Kuhinja je potpuno opremljena. Apartman
              poseduje i ves masinu. Gostima su obezbeđeni peškiri i
              posteljina.Obezbeđeno parking mesto za goste apartmana
            </p>
          </div>
          <img src={pic1} class="w-full h-full object-cover shrink-0" />
        </div>
      </div>
    </div>
  );
};
export default Home;
