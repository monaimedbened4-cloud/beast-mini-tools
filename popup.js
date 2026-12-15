// Builds the menu from tools/list.js and opens the chosen tool.
// You don't need to change this file to add a tool.
import tools from './tools/list.js';

const menu = document.getElementById('menu');
const box = document.getElementById('tool');

function openTool(tool) {
  box.innerHTML = '';
  const title = document.createElement('h2');
  title.textContent = tool.name;
  box.append(title);
  tool.render(box);
  for (const b of menu.children) b.classList.toggle('active', b.dataset.id === tool.id);
}

for (const tool of tools) {
  const b = document.createElement('button');
  b.textContent = tool.icon + ' ' + tool.name;
  b.dataset.id = tool.id;
  b.addEventListener('click', () => openTool(tool));
  menu.append(b);
}

if (tools.length) openTool(tools[0]);
