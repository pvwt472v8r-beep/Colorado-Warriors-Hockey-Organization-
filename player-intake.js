const playerForm = document.querySelector('#player-intake-form');
const discharge = document.querySelector('#discharge');
const explanationLabel = document.querySelector('#discharge-explanation-label');
const explanation = document.querySelector('#discharge-explanation');
const eligibility = [...playerForm.querySelectorAll('fieldset input[type="checkbox"]')];
const none = document.querySelector('#eligibility-none');

const updateExplanation = () => {
  const required = discharge.value === 'No';
  explanationLabel.hidden = !required;
  explanation.disabled = !required;
  explanation.required = required;
};

const validateEligibility = () => {
  eligibility[0].setCustomValidity(
    eligibility.some(option => option.checked) ? '' : 'Please select at least one option.'
  );
};

discharge.addEventListener('change', updateExplanation);
eligibility.forEach(option => option.addEventListener('change', () => {
  if (option.checked) {
    if (option === none) {
      eligibility.forEach(other => { if (other !== none) other.checked = false; });
    } else {
      none.checked = false;
    }
  }
  validateEligibility();
}));

updateExplanation();
validateEligibility();
playerForm.querySelector('button[type="submit"]').disabled = false;
