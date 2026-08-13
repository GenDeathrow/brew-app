export function sidebar(): string {
    return `
        <aside class="sidebar sticky top-0 left-0 h-screen w-64 bg-gray-800 text-white flex flex-col">

            <div class="sidebar-brand">
                <div class="brand-icon">🍺</div>

                <div class="text-4xl">
                    <div class="brand-name">Brew App</div>
                    <div class="brand-version">v0.1.0</div>
                </div>
            </div>

            <nav class="sidebar-nav">

                <a href="#/" class="nav-item">
                    <span>Dashboard</span>
                </a>

                <div class="nav-heading">
                    Brewing
                </div>

                <a href="#/recipes" class="nav-item">
                    <span>Recipes</span>
                </a>

                <a href="#/batches" class="nav-item">
                    <span>Batches</span>
                </a>

                <div class="nav-heading">
                    Manage
                </div>

                <a href="#/inventory" class="nav-item">
                    <span>Inventory</span>
                </a>

                <a href="#/equipment" class="nav-item">
                    <span>Equipment</span>
                </a>

                <div class="nav-heading">
                    Tools
                </div>

                <a href="#/calculators" class="nav-item">
                    <span>Calculators</span>
                </a>

            </nav>

            <div class="sidebar-bottom">

                <a href="#/settings" class="nav-item">
                    <span>Settings</span>
                </a>

            </div>

        </aside>
    `;
}