const API="https://www.themealdb.com/api/json/v1/1";

const heading=document.querySelector('.recipe-heading');
const region=document.querySelector('.recipe-region');
const ingredients=document.querySelector('.ingredients');
const Status=document.querySelector('.status2');
const Title=document.querySelector('title');



function getIngredients(meals)
{
    const items=[];
    for(let i=0;i<=20;i++)
    {
      const name=meals[`strIngredient${i}`]?.trim();
      const measure=meals[`strMeasure${i}`]?.trim();
      if(name)
      items.push(measure ? `${measure} ${name}` : name);
    }

    return items;
}


function renderRecipe(meals)
{
  Title.textContent= `${meals.strMeal} Cookup`;
  heading.textContent =`${meals.strMeal}`;

  region.textContent =[meals.strArea , meals.strCategory].filter(Boolean).join('   Category-');//display only if available
  

  ingredients.replaceChildren(
    ...getIngredients(meals).map((text)=>
    {
      const li=document.createElement('li');
      li.textContent=text;
      return li;
    })
  );
   
  Status.textContent='';
}









async function fetchIngredients(){

     const id=new URLSearchParams(location.search).get('id');
     
     if(!id)
     {
        Status.textContent=`No recipe found`;
        return;
     }
     

     Status.textContent='loading recipe...';
    
    try{
        const res=await fetch(`${API}/lookup.php?i=${encodeURIComponent(id)}`);
        
        if(!res.ok)
            throw new Error(`${res.status} error`);

        const mealData=await res.json();

        const meal=mealData.meals?.[0];

        if(!meal)
        {
            Status.textContent=`no recipe exists`
        }
        renderRecipe(meal);
    }

    catch(err)
    {
        Status.textContent=`Could not load recipe`;
        console.log(err);
    }
    
   

}

fetchIngredients();
