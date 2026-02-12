function setVal(selector, value) {
  const el = document.querySelector(selector);
  if (!el) return false;
  el.focus();
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

function clickSubmit() {
  const btn = document.querySelector("input[type='submit']");
  if (btn) btn.click();
}

chrome.storage.local.get("bnmit", (result) => {
  if (!result.bnmit) return;

  const data = result.bnmit;

  // PAGE 1
  if (document.querySelector("input[placeholder='USN']")) {
    setVal("input[placeholder='USN']", data.usn);
    setVal("#dd", data.day);
    setVal("#mm", data.month);
    setVal("#yyyy", data.year);

    setTimeout(clickSubmit, 800);
    return;
  }

  // PAGE 2
  const select = document.querySelector("select");
  if (select) {
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].text.includes(data.verType)) {
        select.selectedIndex = i;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        break;
      }
    }

    const boxes = document.querySelectorAll("input[type='text'],input[type='tel']");
    if (boxes.length >= 4) {
      for (let i = 0; i < 4; i++) {
        boxes[i].value = data.last4[i];
        boxes[i].dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    setTimeout(clickSubmit, 800);
  }
});