import { supabase } from "./configAuth.js";

const Form=document.querySelector('.auth-form');
const msg=document.querySelector('.status');


Form.addEventListener('submit',async(e)=>{
   
    e.preventDefault()

   const { data,error }=await supabase.auth.signUp({
    email:Form.Email.value.trim(),
    password:Form.Password.value,
   });

   console.log(data);

   if(data.user.aud==='authenticated')
   {
    msg.textContent="already registered,try logging in";
    return;
   }

   if(error)
   {
     msg.textContent=error.message;
     return;
   }

   //session management
   if(data.session)
   {
    msg.textContent='Account Created';
   }
   else
   {
    msg.textContent='Email sent for confirmation';
   }

   if(data.session)
   {
    location.replace('main.html');
   }

});