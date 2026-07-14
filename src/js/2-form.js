const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
const formData = { email: '', message: '' };

// Fill the form from localStorage on page load (if there is saved data)
populateForm();

// Save trimmed field values to formData and localStorage on every input
form.addEventListener('input', event => {
  const { name, value } = event.target;
  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

// Validate on submit, then log and clear everything
form.addEventListener('submit', event => {
  event.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);
  formData.email = '';
  formData.message = '';
  form.reset();
});

function populateForm() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (!savedData) return;

  try {
    const parsedData = JSON.parse(savedData);
    formData.email = parsedData.email ?? '';
    formData.message = parsedData.message ?? '';
    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch (error) {
    console.error(error);
  }
}
