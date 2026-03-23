(function () {
  // Languages where leading shell prompt chars should be stripped on copy
  var SHELL_LANGS = ['shell', 'bash', 'sh', 'zsh', 'fish', 'console', 'terminal'];

  var codeBlocks = document.querySelectorAll('.highlight');

  codeBlocks.forEach(function (block) {
    var code = block.querySelector('code[data-lang]');
    if (!code) return;

    var lang = code.getAttribute('data-lang');
    if (!lang || lang === 'text' || lang === 'plain') return;

    // Build title bar
    var titleBar = document.createElement('div');
    titleBar.className = 'code-title';

    var langSpan = document.createElement('span');
    langSpan.className = 'code-title__lang';
    langSpan.textContent = lang;

    var copyBtn = document.createElement('button');
    copyBtn.className = 'copy-button';
    copyBtn.textContent = 'copy';

    titleBar.appendChild(langSpan);
    titleBar.appendChild(copyBtn);
    block.insertBefore(titleBar, block.firstChild);

    // Copy to clipboard
    copyBtn.addEventListener('click', function () {
      var text = code.innerText.replace(/\n$/, '');

      // Strip shell prompt chars (>, $, #, %) from the start of each line
      if (SHELL_LANGS.indexOf(lang) !== -1) {
        text = text
          .split('\n')
          .map(function (line) { return line.replace(/^[>$#%] ?/, ''); })
          .join('\n');
      }

      navigator.clipboard.writeText(text).then(function () {
        copyBtn.textContent = 'copied!';
        setTimeout(function () { copyBtn.textContent = 'copy'; }, 1500);
      });
    });
  });
})();
