const idea = document.querySelector('#idea');
const count = document.querySelector('#char-count');
const toast = document.querySelector('#toast');
let toastTimer;

idea.addEventListener('input', () => {
  count.textContent = `${idea.value.length.toLocaleString()} / 2,000`;
});

document.querySelector('#example-button').addEventListener('click', () => {
  idea.value = 'Why do we procrastinate even when we care about the outcome? Explain the science of getting started, with one practical tip viewers can try today.';
  idea.dispatchEvent(new Event('input'));
  idea.focus();
});

document.querySelectorAll('.engine-card').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.engine-card').forEach((card) => {
      const selected = card === button;
      card.classList.toggle('selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  });
});

document.querySelectorAll('.style-card').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.style-card').forEach((card) => {
      const selected = card === button;
      card.classList.toggle('chosen', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  });
});

document.querySelectorAll('.format-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.format-button').forEach((card) => {
      const selected = card === button;
      card.classList.toggle('active', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  });
});

document.querySelector('#more-styles').addEventListener('click', () => {
  showToast('The 20-style catalog can be connected to the project skill next.');
});

document.querySelector('#projects-button').addEventListener('click', () => {
  showToast('No saved projects yet. Build a brief to get started.');
});

document.querySelector('#studio-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const source = idea.value.trim();
  if (!source) {
    idea.focus();
    idea.setAttribute('aria-invalid', 'true');
    showToast('Add an idea, script, or link to build your brief.');
    return;
  }
  idea.removeAttribute('aria-invalid');
  const engine = document.querySelector('.engine-card.selected').dataset.engine;
  const style = document.querySelector('.style-card.chosen').dataset.style;
  const format = document.querySelector('.format-button.active').dataset.format;
  const voiceover = document.querySelector('#voiceover').checked ? 'On' : 'Off';
  const captions = document.querySelector('#captions').checked ? 'On' : 'Off';
  const engineName = engine === 'code' ? 'Code engine' : 'Model engine';
  const brief = `Create a stickman video using the Stickman Video Director workflow.\n\nIDEA / SCRIPT\n${source}\n\nENGINE\n${engineName}\n\nVISUAL STYLE\n${style}\n\nFORMAT\n${format} ${format === '9:16' ? '(portrait)' : '(landscape)'}\n\nVOICEOVER\n${voiceover}\n\nCAPTIONS\n${captions}\n\nStart by developing the script and a scene-by-scene plan. Share the script and a short style preview for approval before producing the full video.`;
  document.querySelector('#brief-text').textContent = brief;
  document.querySelector('#result').hidden = false;
  document.querySelector('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#close-result').addEventListener('click', () => {
  document.querySelector('#result').hidden = true;
});

document.querySelector('#copy-button').addEventListener('click', async () => {
  const text = document.querySelector('#brief-text').textContent;
  try {
    await navigator.clipboard.writeText(text);
    document.querySelector('#copy-status').textContent = 'Copied to clipboard';
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
    document.querySelector('#copy-status').textContent = 'Copied to clipboard';
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}
