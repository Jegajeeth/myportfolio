
// element selection
const image = document.getElementById("profileImg");
const cursorFollower = document.getElementById("cursor-follower");
const wellwishes = document.getElementById("wellwish");
const wishes = ["señor y señora", "Los señores", "amigos", "compañeros", "familia", "seres queridos", "queridos amigos", "querida familia"];

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            image.classList.add("visible");
        }
    });
}, { threshold: 0.5 });

observer.observe(image);

// cursor follower event
document.addEventListener("mousemove", (e) => 
    {
        cursorFollower.style.transform = `translate(-50%, -50%) translate(${e.clientX}px, ${e.clientY}px)`;
    });

// wellwishes event
var wellwishesTimeout = () => 
{
    var wisheslength = wishes.length;
    var randomIndex = Math.floor(Math.random() * wisheslength);
    wellwishes.textContent = `${wishes[randomIndex]}`;
    window.setTimeout(wellwishesTimeout, 3000);
}
wellwishesTimeout();

wellwishes.addEventListener("change", () =>
{
    wellwishes.classList.add("fade-in");
});
