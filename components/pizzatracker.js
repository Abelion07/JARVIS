export default function netWatchCard(data = {}) {
  const { status, date, winner } = data;

  return `<div class="card lower-card netwatch-card">
    <h3>Net-Watch: Food Tracker</h3>
    <div class="card-scroll mono-panel">
      > Status: <span style="color: ${status == "Connected" ? "#00ff88;" : "#ff1100;"}">${status}</span> <br>
      > Date: ${date} <br><br>
      <span style="color: var(--neon);">[ ${winner} ]</span>
    </div>
  </div>`;
}
