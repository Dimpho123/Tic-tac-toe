import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { HeaderWrapper, LightModeIcon, DarkModeIcon } from "./Header.styled";
import { ReactComponent as Logo } from "../../assets/svgs/tic-tac-toe.svg";
import { useNavigate } from "react-router-dom";
import { SoundEffectsContext } from "../../context/SoundEffectsContext";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
const { hoverSfx, clickSfx } = useContext(SoundEffectsContext);
 const navigate = useNavigate();
  return (
    <HeaderWrapper>
      <Logo
       className="logo" 
       onClick={() => {
        clickSfx();
        navigate("/");
        }} 
        onMouseEnter={() => hoverSfx()} />
      <span 
      onClick={() => {
        clickSfx();
        toggleTheme();

        }} onMouseEnter={() => hoverSfx()}>
{theme === "light" ? <LightModeIcon /> : <DarkModeIcon /> }
      </span>
      
     {/* <button onClick={() => toggleTheme()}>
        ToggleTheme
      </button>
      */}
     
    </HeaderWrapper>
  );
}

export default Header;