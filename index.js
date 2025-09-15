const form = document.querySelector("#bookinput");
const titleInput = document.querySelector("#bookTitle");
const authorInput = document.querySelector("#bookAuthor");
const yearInput = document.querySelector("#bookYear");
const tableBody = document.querySelector("#booksTable");

const message = document.createElement("p");
message.style.margin = "1rem 0";
message.style.fontWeight = "bold";
form.parentElement.insertBefore(message, form);

function showMessage(text, color = "green") {
    message.textContent = text;
    message.style.color = color;
    setTimeout(() => (message.textContent = ""),4000);
}
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (titleInput.value === "" || authorInput.value === "" || yearInput.value === "") {
        showMessage("Please enter all values", "red");
        return;
    }

    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = titleInput.value;

    const authorCell = document.createElement("td");
    authorCell.textContent = authorInput.value;

    const yearCell = document.createElement("td");
    yearCell.textContent = yearInput.value;

    const actionsCell = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "🖋 Edit";
    editBtn.className = "editBtn btn";
    editBtn.addEventListener("click", () => {
        if (editBtn.textContent === "🖋 Edit") {
            titleCell.contentEditable = true;
            authorCell.contentEditable = true;
            yearCell.contentEditable = true;
            editBtn.textContent = "Save";
            } else {
            titleCell.contentEditable = false;
            authorCell.contentEditable = false;
            yearCell.contentEditable = false;
            editBtn.textContent = "🖋 Edit";
            showMessage("Book updated!");
        }
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🚮 Delete";
    deleteBtn.className = "deleteBtn btn";
    deleteBtn.addEventListener("click", () => {
        row.remove();
        showMessage("Book deleted", "red");
    });

    actionsCell.append(editBtn, deleteBtn);
    row.append(titleCell, authorCell, yearCell, actionsCell);
    tableBody.appendChild(row);

    showMessage("Book successfully added!");
    form.reset();
});
