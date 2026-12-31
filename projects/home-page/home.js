// The colour picker: sets data-line on the page, and nothing else. Without
// JavaScript the picker stays hidden and the page keeps its base look.
const picker = document.querySelector('.picker');
const apply = (line) => {
  document.body.dataset.line = line;
};

picker.hidden = false;
picker.addEventListener('change', (event) => apply(event.target.value));
// A browser can restore the last choice on reload or Back
apply(picker.querySelector('input:checked').value);
