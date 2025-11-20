import React from "react";

const Header = ({backgroundPic, fontFamily})=>{
    console.log(backgroundPic);
     return (
      <header
  className="header text-center py-8 bg-red-900 bg-center text-white"
>
  <h1
    className="text-3xl sm:text-5xl md:text-6xl font-bold"
    style={{ fontFamily: `${fontFamily}` }}
  >
    Shanes' Movie Hobby
  </h1>

  <p className="text-sm sm:text-base md:text-lg mt-1">
    Everything you need to know about my favorite movies
  </p>
</header>

     );
}

export default Header;
