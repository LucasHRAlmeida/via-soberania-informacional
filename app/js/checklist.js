const CHECKLIST_KEY = 'checklist-evidencia-v1';

export async function loadChecklist() {
  const response = await fetch('../content/protocolos/checklist-evidencia.json');
  if (!response.ok) throw new Error('Não foi possível carregar o checklist.');
  return response.json();
}

export function renderChecklist(container, checklist, onChange) {
  container.innerHTML = '';

  checklist.items.forEach((item) => {
    const row = document.createElement('label');
    row.className = 'checklist-item';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = item.completed;
    input.addEventListener('change', () => {
      item.completed = input.checked;
      onChange(checklist);
    });

    const text = document.createElement('span');
    text.textContent = item.label;

    row.append(input, text);
    container.append(row);
  });
}

export function saveChecklist(checklist) {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist));
}

export function loadSavedChecklist(fallback) {
  const saved = localStorage.getItem(CHECKLIST_KEY);
  return saved ? JSON.parse(saved) : fallback;
}
