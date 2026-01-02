const body = document.querySelector('body');

body.addEventListener("click", (e) => {
    console.log(e.clientX, e.clientY);

    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');
    circleElement.textContent = "Hii";

    const colors = [
        "red", "green", "blue", "yellow", "orange", "pink", "purple", "brown",
        "gray", "cyan", "magenta", "lime", "teal", "navy", "maroon", "olive",
        "aqua", "silver", "gold",
        "lightblue", "lightgreen", "lightpink", "lightyellow", "lightgray",
        "lightskyblue", "lightcoral", "lightseagreen", "lavender", "peachpuff",
        "darkblue", "darkgreen", "darkred", "darkorange", "darkviolet",
        "darkcyan", "darkmagenta", "darkgoldenrod", "darkslategray",
        "darkturquoise",
        "coral", "salmon", "plum", "orchid", "khaki", "mintcream", "thistle",
        "wheat", "powderblue", "mistyrose",
        "forestgreen", "seagreen", "springgreen", "sienna", "peru", "chocolate",
        "tan", "burlywood", "lawngreen", "olivegreen",
        "deeppink", "hotpink", "chartreuse", "orangered", "dodgerblue",
        "mediumspringgreen", "turquoise", "deepskyblue"
    ];

    circleElement.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    circleElement.style.left = `${e.clientX-25}px`;
    circleElement.style.top = `${e.clientY-25}px`;

    body.append(circleElement);
    setTimeout(() => {
        circleElement.remove();
    }, 5000)
});
