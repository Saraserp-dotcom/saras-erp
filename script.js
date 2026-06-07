const phoneNumber = "+919454496369"; // Change this number before publishing

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.getElementById("themeBtn").textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });
revealItems.forEach(item => observer.observe(item));

let counted = false;
function runCounters(){
  if(counted) return;
  counted = true;
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const timer = setInterval(() => {
      current += step;
      if(current >= target){ current = target; clearInterval(timer); }
      el.textContent = current;
    }, 20);
  });
}
window.addEventListener("scroll", runCounters);
setTimeout(runCounters, 700);

const slides = ["Dashboard Preview", "Sales Billing Preview", "Purchase Entry Preview", "Stock Report Preview", "PDF Invoice Preview"];
let slide = 0;
function changeSlide(direction){
  slide = (slide + direction + slides.length) % slides.length;
  document.getElementById("slideBox").textContent = slides[slide];
}

function submitDemo(event){
  event.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const business = document.getElementById("business").value;
  const message = document.getElementById("message").value;
  const text = `Hello, I want SARAS ERP demo.%0AName: ${name}%0AMobile: ${phone}%0ABusiness: ${business}%0AMessage: ${message}`;
  window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
}

document.getElementById("whatsappBtn").href = `https://wa.me/${phoneNumber}?text=Hello,%20I%20want%20SARAS%20ERP%20demo.`;
