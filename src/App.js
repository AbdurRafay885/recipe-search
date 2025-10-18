import React from 'react';
import './components/RecipeStyle.css';
import Meal from './components/Meal';
import Recipe from './components/Recipe';
import {BrowserRouter, Route, Routes} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Meal/>}/>
        <Route exact path="/:recipeId" element={<Recipe/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;