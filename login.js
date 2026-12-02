import { supabase } from './configAuth.js'


const Form=document.querySelector('.login-form');
const msg=document.querySelector('.status');

Form.addEventListener('submit',async(e)=>{
   e.preventDefault();
    const {error}=await supabase.auth.signInWithPassword(
        {
          email:Form.Email.value.trim(),
          password:Form.Password.value,
        });

    if(error)
    {
        msg.textContent=error.message;
        return;
    }
    
    location.replace('main.html');
    
});