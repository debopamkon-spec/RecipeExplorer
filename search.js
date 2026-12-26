
//store the api key
import {api} from "./configAuth.js"
import { supabase } from "./configAuth.js";
import { loadCuisine } from "./cuisine.js";

const API=api;



//grab the essential Ids
const input=document.querySelector('input[name=Search]');
const Form=document.querySelector('form');
const grid=document.querySelector('.dish-grid');
const image=document.querySelector('.icon');

const status1=document.querySelector('#status1')
const title=document.querySelector('#dish-title');

//preventing over-crowding of requests we use timeout
let timer=null;
//to prevent pending old request while new request is made
let controller=null;


export async function fetchMeals(url)
{
    
    controller?.abort();                 // cancel the previous request
    controller = new AbortController();

 
    const result=await fetch(url,{ signal: controller.signal });
    if(!result.ok)
    {
      throw new Error(`HTTPS:result${result.status}`);
    }
    
    const data=await result.json();

    if(data.meals)
    {
        return data.meals;
    }
    else
    {
        return [];
    }

}

async function searchMeals(query){
    query=query.trim();//delete whitespace

    if(!query)
    {
        loadrecommended();
        console.log("working");//load your recommended
    }
    else
        {
    title.textContent='';
    status1.textContent=`searching for ${query}...`;
    
    try
    {
       const meals=await fetchMeals(`${API}/search.php?s=${encodeURIComponent(query)}`);
       renderMeal(meals);
       status1.textContent=meals.length?`${meals.length} results found`:`no such dish found`;
    }
    catch(err)
    {
        if(err.name==='AbortError')return;//multiple requests made at the same time
        //some other error
        grid.replaceChildren();
        status1.textContent=`something went wrong`;
        console.log(err);
    }
  }

}

async function loadrecommended(){
      title.textContent= 'Recommended Dishes';

      status1.textContent='Pick a Recipe today';

    // first 5 dishes starting with "a"
     try{ 
       const meals = await fetchMeals(`${API}/search.php?f=a`);
       renderMeal(meals.slice(0, 5));
       
     }
      catch(err){
      if (err.name !== 'AbortError') 
       console.error(err);
      } 
}


export function createCards(meal){
    const card=document.createElement('div');
    card.className='dishcard';

     const img = document.createElement('img');
     img.src = `${meal.strMealThumb}/preview`;   // small thumbnail
     img.alt = meal.strMeal;
     img.loading = 'lazy';

     const heading = document.createElement('h3');
     heading.className = 'heading';
     heading.textContent = meal.strMeal;   //object property of meal name

     const link = document.createElement('a');
     
     link.addEventListener('click', async(e)=>
     {
        const{data :{session}}=await supabase.auth.getSession();
        if(!session)
          {
            status1.textContent='User not logged in';
            location.href=`login.html`;
          }
          else
          {
            location.href=`recipe.html?id=${encodeURIComponent(meal.idMeal)}`;
          }
     });
       //link based on meal id
     link.textContent = 'View recipe';
     link.className = 'recipe-link';

     card.append(img,heading,link);

     return card;

}


function renderMeal(meals){
    grid.replaceChildren(...meals.map(createCards));
}



input.addEventListener('input', () => {
  clearTimeout(timer); ///after every keystroke clear timer
  timer = setTimeout(() => searchMeals(input.value), 500);

});

loadrecommended();
 
//show this by default


/* Form.addEventListener('submit',(e)=>
{
    e.preventDefault();
    clearTimeout(timer);
    if(input.value!='')
    searchMeals(input.value);
}); */















