import React from 'react'
import { useNavigate } from 'react-router-dom'

const MealItem = ({data}) => {

  let navigate = useNavigate();

  return (
    <>

      {
         (!data) ? "Meals Not Found!" : data.map(item => {
           return (
              <div class="card" key={item.idMeal} onClick={() => navigate(`/${item.idMeal}`)}>
                <img src={item.strMealThumb} alt="Meal" />
                <h3>{item.strMeal}</h3>
              </div>
           )
         })
      }

    </>
  )
}

export default MealItem
