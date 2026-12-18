(() => {
  const $ = (selector) => document.querySelector(selector);
  const toast = (message) => {
    const node = $("#toast"); node.textContent = message; node.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove("show"), 2800);
  };
  let total = 69.8;
  const base = [{name:"Wartezimmer-Luft",price:49.9},{name:"Begrüßungsgebühr",price:19.9}];
  let items = [...base];
  const money = (value) => value.toLocaleString("de-DE",{style:"currency",currency:"EUR"});
  function renderReceipt(){
    $("#receiptLines").replaceChildren(...items.map(item => {
      const row=document.createElement("div"),name=document.createElement("span"),price=document.createElement("b");
      name.textContent=item.name;price.textContent=money(item.price);row.append(name,price);return row;
    }));
    total=items.reduce((sum,item)=>sum+item.price,0);$("#total").textContent=money(total);
  }
  document.querySelectorAll("[data-price]").forEach(button=>button.addEventListener("click",()=>{
    items.push({name:button.dataset.name,price:Number(button.dataset.price)});renderReceipt();
    toast("Fantastisch! Ihre rein fiktive Rechnung wächst. 💸");
  }));
  $("#receiptReset").addEventListener("click",()=>{items=[...base];renderReceipt();toast("Die Fantasie-Rechnung wurde zurückgesetzt.");});
  const reviews=[
    ["„Ich kam für eine Kontrolle und ging mit einem Abo für die Luft im Wartezimmer.“","— Herr X aus Nirgendwo"],
    ["„Der Empfang war kalt, die Rechnung heiß. 11/10, würde nie wiederkommen.“","— Eine erfundene Person"],
    ["„Endlich eine Praxis, die Gebühren für Gebühren erhebt.“","— Bot 404"]
  ];
  let reviewIndex=0;
  $("#addReview").addEventListener("click",()=>{
    const [quote,author]=reviews[reviewIndex++%reviews.length],card=document.createElement("article");
    card.className="review";const stars=document.createElement("div");stars.className="stars";stars.textContent="★★★★★";
    const p=document.createElement("p");p.textContent=quote;const small=document.createElement("small");small.textContent=author;
    const label=document.createElement("label");label.textContent="100% AUSGEDACHT";card.append(stars,p,small,label);$("#reviewGrid").prepend(card);
    toast("Neue Fantasie-Bewertung veröffentlicht.");
  });
  $("#panicBtn").addEventListener("click",()=>toast("NOTFALL! Unsere Gebührenabteilung wurde informiert. (Satire!)"));
  let audioContext=null,oscillator=null,gain=null;
  $("#soundBtn").addEventListener("click",()=>{
    if(oscillator){gain.gain.setTargetAtTime(0,audioContext.currentTime,.03);oscillator.stop(audioContext.currentTime+.12);oscillator=null;$("#soundBtn").textContent="▶ Bohrer-Simulator";toast("Bohrer aus. Ihre Ohren danken.");return;}
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx){toast("Audio wird von diesem Browser nicht unterstützt.");return;}
    audioContext ||= new AudioCtx();oscillator=audioContext.createOscillator();gain=audioContext.createGain();
    oscillator.type="sawtooth";oscillator.frequency.value=1450;gain.gain.value=.025;oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start();
    $("#soundBtn").textContent="■ Bohrer stoppen";toast("BRRRRRRRR! (Nur ein Soundeffekt.)");
  });
  renderReceipt();
})();