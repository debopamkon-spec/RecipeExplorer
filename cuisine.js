import {api} from './configAuth.js'
import { createCards } from './search.js';

const status2=document.querySelector('#status2');

const Cuisine=["Indian","Chinese","Canadian"];

const dishLimit=5;

async function fetchCuisine(area)
{
    const data=await fetch(`${api}/filter.php?a=${encodeURIComponent(area)}`);
    const res=await data.json();

    if(!data.ok)
    {
      status1.textContent=`failed to fetch,${res.status}`;
      return;
    }

    return res.meals ?? [].splice(0,dishLimit);
}


export async function loadCuisine()
{
    for(const area of Cuisine)
    {
        const row=document.querySelector(`[data-area="${area}"]`);//DOM area grabbed
       
        try{
            const meals=await fetchCuisine(area);
            if(!meals)
            {
                console.log('error');
            }
            row.replaceChildren(...meals.map((m)=>createCards(m)))
        }
        catch(err)
        {
            row.textContent='could not found dishes';
            console.log(err);
        }
    }
}

loadCuisine();