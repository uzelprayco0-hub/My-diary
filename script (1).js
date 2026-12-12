// EXTERNAL JS: save, show, and delete entries
let entries = [];
try {
  entries = JSON.parse(localStorage.getItem("diary")) || [];
} catch (e) {}

function store() {
  try {
    localStorage.setItem("diary", JSON.stringify(entries));
  } catch (e) {}
}

function saveEntry() {
  const title = document.getElementById("title");
  const content = document.getElementById("content");

  if (!title.value.trim() || !content.value.trim()) {
    alert("Add a title and write something first.");
    return;
  }

  entries.unshift({
    title: title.value,
    mood: document.getElementById("mood").value,
    content: content.value,
    date: new Date().toLocaleString()
  });

  store();
  showEntries();
  title.value = "";
  content.value = "";
  document.getElementById("count").textContent = "0 characters";
}

function deleteEntry(index) {
  if (confirm("Delete this entry?")) {
    entries.splice(index, 1);
    store();
    showEntries();
  }
}

function showEntries() {
  const list = document.getElementById("entries");
  list.innerHTML = "";

  if (entries.length === 0) {
    list.textContent = "No entries yet. Write your first one above.";
    return;
  }

  entries.forEach(function (entry, index) {
    const box = document.createElement("div");
    box.className = "entry";

    // textContent keeps typed text from running as code
    [["h3", entry.title],
     ["small", entry.mood + " | " + entry.date],
     ["p", entry.content]].forEach(function (part) {
      const el = document.createElement(part[0]);
      el.textContent = part[1];
      box.appendChild(el);
    });

    const button = document.createElement("button");
    button.className = "plain";
    button.textContent = "Delete";
    button.onclick = function () { deleteEntry(index); };
    box.appendChild(button);
    list.appendChild(box);
  });
}

showEntries();
