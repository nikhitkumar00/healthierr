import { useDataContext } from "@/context/WeightsContext";

interface Theme {
  name: string;
  value: string;
}

interface ThemeCategory {
  name: string;
  themes: Theme[];
}

const themeCategories: ThemeCategory[] = [
  {
    name: "Basic",
    themes: [
      { name: "Light", value: "light" },
      { name: "Dark", value: "dark" },
      { name: "Dim", value: "dim" },
    ],
  },
  {
    name: "Colorful",
    themes: [
      { name: "Cupcake", value: "cupcake" },
      { name: "Bumblebee", value: "bumblebee" },
      { name: "Emerald", value: "emerald" },
      { name: "Valentine", value: "valentine" },
      { name: "Halloween", value: "halloween" },
      { name: "Garden", value: "garden" },
      { name: "Forest", value: "forest" },
      { name: "Aqua", value: "aqua" },
      { name: "Pastel", value: "pastel" },
      { name: "Fantasy", value: "fantasy" },
      { name: "Autumn", value: "autumn" },
      { name: "Sunset", value: "sunset" },
      { name: "Caramel Latte", value: "caramellatte" },
    ],
  },
  {
    name: "Professional",
    themes: [
      { name: "Corporate", value: "corporate" },
      { name: "Business", value: "business" },
      { name: "Luxury", value: "luxury" },
      { name: "Nord", value: "nord" },
      { name: "Lo-Fi", value: "lofi" },
    ],
  },
  {
    name: "Creative",
    themes: [
      { name: "Synthwave", value: "synthwave" },
      { name: "Retro", value: "retro" },
      { name: "Cyberpunk", value: "cyberpunk" },
      { name: "Wireframe", value: "wireframe" },
      { name: "Black", value: "black" },
      { name: "Dracula", value: "dracula" },
      { name: "CMYK", value: "cmyk" },
      { name: "Acid", value: "acid" },
      { name: "Lemonade", value: "lemonade" },
      { name: "Night", value: "night" },
      { name: "Coffee", value: "coffee" },
      { name: "Winter", value: "winter" },
      { name: "Abyss", value: "abyss" },
      { name: "Silk", value: "silk" },
    ],
  },
];

const ThemeSelector = () => {
  const { theme: currentTheme, handleThemeChange } = useDataContext();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Theme Customization</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {themeCategories.map((category) => (
          <div key={category.name} className="card bg-base-200 hover:shadow-md transition-shadow">
            <div className="card-body p-4">
              <h4 className="card-title text-sm font-medium mb-2">{category.name}</h4>
              <div className="grid grid-cols-2 gap-2">
                {category.themes.map((theme) => (
                  <button
                    key={theme.value}
                    className={`btn normal-case transition-colors ${
                      currentTheme === theme.value ? "btn-primary" : "btn-ghost hover:btn-primary/20"
                    }`}
                    onClick={() => handleThemeChange(theme.value)}
                    aria-label={`Switch to ${theme.name} theme`}
                  >
                    {theme.name}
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
