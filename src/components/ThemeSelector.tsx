import { useDataContext } from "@/context/WeightsContext";

const themeCategories = [
  {
    name: "Basic",
    themes: ["light", "dark", "dim"],
  },
  {
    name: "Colorful",
    themes: [
      "cupcake",
      "bumblebee",
      "emerald",
      "valentine",
      "halloween",
      "garden",
      "forest",
      "aqua",
      "pastel",
      "fantasy",
      "autumn",
      "sunset",
      "caramellatte",
    ],
  },
  {
    name: "Professional",
    themes: ["corporate", "business", "luxury", "nord", "lofi"],
  },
  {
    name: "Creative",
    themes: [
      "synthwave",
      "retro",
      "cyberpunk",
      "wireframe",
      "black",
      "dracula",
      "cmyk",
      "acid",
      "lemonade",
      "night",
      "coffee",
      "winter",
      "abyss",
      "silk",
    ],
  },
];

const ThemeSelector = () => {
  const { theme: currentTheme, handleThemeChange } = useDataContext();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Themes</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {themeCategories.map((category) => (
          <div key={category.name} className="card bg-base-200">
            <div className="card-body p-4">
              <h4 className="card-title text-sm font-medium">{category.name}</h4>
              <div className="grid grid-cols-2 gap-2">
                {category.themes.map((theme) => (
                  <button
                    key={theme}
                    className={`btn btn-sm btn-dash normal-case ${currentTheme === theme ? "btn-primary" : "btn-ghost"}`}
                    onClick={() => handleThemeChange(theme)}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
