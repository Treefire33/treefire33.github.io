function setTheme(themeName)
{
    localStorage.setItem("selected-theme", themeName);
    let elements = document.querySelectorAll("*");
    for (let i = 0; i < elements.length; i++)
    {
        var element = elements[i];
        element.classList.remove("theme-light", "theme-dark");
        element.classList.add(themeName);
    }
}

function toggleTheme()
{
    let currentTheme = localStorage.getItem("selected-theme");
    console.log(currentTheme);
    if (currentTheme == "theme-light")
    {
        setTheme("theme-dark");
    }
    else
    {
        setTheme("theme-light");
    }
}

document.getElementById("theme-toggle").onclick = toggleTheme;
