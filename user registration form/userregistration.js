
    const form=document.getElementById("form");
    const username=document.getElementById("username");
    const email=document.getElementById("email");
    const password=document.getElementById("password");
    const confpassword=document.getElementById("password2");
    
    String.prototype.isEmail=function()
    {
      return!!this.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/);
    }

      String.prototype.isAlpha=function()
    {
      return!!this.match(/^[a-zA-Z_]*$/);
    }
    function  checkRequired(inputs)
   {
      inputs.forEach(input =>{
        if(input.value.trim()==="")
        {
          //error 
          errorinput(input,`${getname(input)} is Required`);
        }
        else{
          //success
          successinput(input)
        }
      });
      }

    function getname(input)
    {
      return input.id
    }
    function errorinput(input,message)
    {
           const formgroup=input.parentElement;
           formgroup.className="form-group error";
            const paratag=formgroup.querySelector("p");
           paratag.innerHTML=message;
    }

    function successinput(input,message)
    {
     const formgroup=input.parentElement;
      formgroup.className="form-group success";
      const paratag=formgroup.querySelector("p");
      paratag.innerHTML="";
    }

    function checklength(input,min,max)
    {
      innsertdata=input.value.trim().length;
      if(innsertdata<min)
      {
         errorinput(input,`${getname(input)} is must be atleast greater than${min}characters`);
      }
      else if(innsertdata>max){
          errorinput(input,`${getname(input)} is must be atleast greater than${max}characters`);
      }
      else{
        successinput(input);
      } 
    }
    function checkconfpassword(password1,password2){
      if(password1.value!==password2.value){
        errorinput(password2,`Password does not match`);
      }
    }

    function checkemail(input){
      if(!input.value.trim().isEmail()){
        errorinput(input,`This is not an valid email address`);
      }
    }

      function checkaplha(inputaplha){
      if(!inputaplha.value.trim().isAlpha()){
         errorinput(inputaplha,`This is not an valid username`);
      }
    }
  

    form.addEventListener("submit",function(e)
    {
      e.preventDefault();
      checkRequired([username,email,password,confpassword]);
      checklength(username,5,10);
      checklength(password,5,10);
      checkconfpassword(password,confpassword);
      checkemail(email);
      checkaplha(username)
     });

