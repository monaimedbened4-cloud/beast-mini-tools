// Example tool. Copy this file to start your own tool.
// Every tool has: id, name, icon, and render(box).
export default {
  id: 'clock',
  name: 'Clock',
  icon: '🕒',
  render(box) {
    const p = document.createElement('p');
    p.className = 'big';
    const tick = () => (p.textContent = new Date().toLocaleTimeString());
    tick();
    setInterval(tick, 1000);
    box.append(p);
  }
};
