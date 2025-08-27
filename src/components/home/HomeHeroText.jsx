import React from "react";
import Video from "./video";

function HomeHeroText() {
  return (
    <div className="font-[font-1]  mt-72 lg:mt-0 pt-5 text-center">
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]">
        L'étincelle
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw] ">
        qui
        <div className="h-[7vw] w-[16vw] rounded-[9999px] overflow-hidden flex items-center justify-center">
          <div className="h-full w-full [clip-path:inset(0_round_9999px)]">
            <Video />
          </div>
        </div>
        génère
      </div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]">
        la créativité
      </div>
    </div>
  );
}

export default HomeHeroText;
