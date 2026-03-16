export default function Navbar() {
  return `<nav>
        <button class="nav-icon" type="button" data-panel="focus" aria-label="Focus mode">📊</button>
        <button class="nav-icon" type="button" data-panel="timeline" aria-label="Mission timeline">📅</button>
        <button class="nav-icon" type="button" data-panel="sync" aria-label="Live sync">📡</button>
        <button class="nav-icon" type="button" data-panel="settings" aria-label="Settings">⚙️</button>
    </nav>
    <aside class="control-panel" id="control-panel" aria-hidden="true">
      <div class="control-panel-head">
        <h3 id="control-panel-title">Command Deck</h3>
        <button class="control-panel-close" type="button" data-panel-close aria-label="Close panel">×</button>
      </div>
      <div class="control-panel-body" id="control-panel-body"></div>
    </aside>`;
}
