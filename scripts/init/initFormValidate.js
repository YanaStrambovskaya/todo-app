export default function initFormValidate(form) {
  if (!form) return;
  const titleInput = form.querySelector('input[name="title"]');
  const tagInput = form.querySelector('input[name="tag"]');
  const submitBtn = form.querySelector('button[type="submit"]');

  titleInput.addEventListener("input", validate);
  tagInput.addEventListener("change", validate);

  function validate() {
    const title = titleInput.value.trim();
    const tag = tagInput.value.trim();

    const isValid = title !== "" && tag !== "";
    submitBtn.disabled = !isValid;
  }
}
