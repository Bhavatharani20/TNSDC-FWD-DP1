// simple form handler
document.getElementbyId("contactform")
.addEventListener("submit",
                 function(e){
  e.preventDefault();
  document.getElementbyid("formmessage")
  .innertext="thank you ! your message has been sent.";
  this.reset();
});