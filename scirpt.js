let text = document.getElementById("text");
let btn = document.getElementById("btn")

btn.addEventListener("click",  ()  => {
 console.log(text.value)

 const speech = new SpeechSynthesisUtterance(text.value);

  speech.lang = "en-US";
  speech.rate = 1; 
  speech.pitch = 1;

  speechSynthesis.speak(speech);

})                                                                                                                                                                                                                                                    