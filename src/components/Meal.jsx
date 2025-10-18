import React from 'react'
import { useState } from "react";
import { useEffect } from "react";
import MealItem from "./MealItem";
import RecipeIndex from "./RecipeIndex";
import Logo from "./logo.png";
import { FaSearch } from 'react-icons/fa';
import { HiOutlineArrowUp } from 'react-icons/hi';
import { HiOutlineArrowDown } from "react-icons/hi";

const Meal = () => {

  const [ search, setSearch ] = useState();
  const [ show, setShow ] = useState(false);
  const [ item, setItem ] = useState("");
  const [ url, setUrl ] = useState("https://www.themealdb.com/api/json/v1/1/search.php?f=a");

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(false);

  const [activeAlpha, setActiveAlpha] = useState('');

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Scroll to bottom
  const scrollToBottom = () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  };

  // Listen to scroll to toggle buttons
  const handleScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Show scroll-to-top if not already at top
    setShowScrollTop(scrollTop > 100);

    // Show scroll-to-bottom if not already at bottom
    setShowScrollDown(scrollTop + windowHeight < docHeight - 100);
  };

  useEffect(() => {
    handleScroll(); // run initially
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetch(url).then(response => response.json()).then(data => {
      setItem(data.meals);
      setShow(true);
    })
  }, [url])

  const searchRecipe = (e) => {
    setUrl(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
  }

  const setIndex = (alpha) => {
    setActiveAlpha(alpha);
    setUrl(`https://www.themealdb.com/api/json/v1/1/search.php?f=${alpha}`)
  }

  return (
    <>

    {showScrollDown && (
      <div className="scroll-down" onClick={scrollToBottom}>
        <HiOutlineArrowDown size={35} color="#fff" className='arrow'/>
      </div>
    )}

      <div className="main">
        
        <div className="top-section">

          <div className="logo">
            <img src={Logo} alt="Logo" className='logo-img'/>
            <div className="logo-text"><p>Recipe</p> <p>Radar</p></div>
          </div>

          <div className="heading">
              <h1>Find the Perfect Recipe for Your Next Meal</h1>
              <h3>Explore delicious, easy-to-follow recipes made with everyday ingredients. Whether you're craving something sweet or savory, we've got you covered!</h3>
          </div>

        </div>

        <div className="search-box">
             <input type="text" className="search-bar" placeholder='Search Your Favourite Recipe...' onChange={e => setSearch(e.target.value)} onKeyDown={searchRecipe} autoFocus />
             <FaSearch className="search-icon" />
        </div>

        <div className="indexContainer">
            <RecipeIndex alphaIndex={(alpha)=>setIndex(alpha)} activeAlpha={activeAlpha}/>
        </div>

        <div className="container">
            {
              show ? <MealItem data={item}/> : "Recipe Not Found!"
            }
        </div>

      </div>

      {showScrollTop && (
        <div className="scroll-top" onClick={scrollToTop}>
          <HiOutlineArrowUp size={35} color="#fff" className='arrow'/>
        </div>
      )}

    </>
  )
}

export default Meal
