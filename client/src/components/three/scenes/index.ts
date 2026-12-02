// Stable loader functions (module-level) so ThreeStage can cache each lazy scene.
export const loadGlobeScene = () => import('./GlobeScene');
