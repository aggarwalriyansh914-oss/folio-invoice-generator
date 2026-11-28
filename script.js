
// ========================================
// 1. Company Details and Service Catalogue
// ========================================

const businessName = "Pixel Studio";

const services = [
    { id: 1, name: "Website Design", rate: 10000 },
    { id: 2, name: "Logo Design", rate: 1500 },
    { id: 3, name: "Website Maintenance", rate: 500 },
    { id: 4, name: "Social Media Design", rate: 800 },
    { id: 5, name: "SEO Optimization", rate: 3000 }
];


// ========================================
// 2. Application Data
// ========================================

let items = [];
let invoices = [];
let clients = [];

let editing = null;
let nextNumber = 1001;

const storageKey = "folio_redesign_invoices";


// ========================================
// 3. Helper Functions
// ========================================

// Select an HTML element using its ID.

function $(id) {
    return document.getElementById(id);
}


// Format an amount in Indian Rupees.

function money(amount) {
    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}


// Round decimal values.

function round(number) {
    return Math.round(number * 100) / 100;
}


// Generate a unique ID.

function generateId() {
    return Date.now().toString(36) +
           Math.random().toString(36).slice(2);
}


// Prevent user input from becoming HTML code.

function safe(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}


// Display success or error messages.

function message(text, isError = false) {

    const box = $("message");

    box.textContent = text;
    box.className = isError ? "error" : "";
    box.hidden = false;
}


// ========================================
// 4. Load Saved Invoices
// ========================================

function loadInvoices() {

    try {

        const data = localStorage.getItem(storageKey);

        invoices = data ? JSON.parse(data) : [];

        if (!Array.isArray(invoices)) {
            throw new Error("Invalid invoice data");
        }

        // Find the highest existing invoice number.

        for (const invoice of invoices) {

            const number = Number(
                invoice.number.split("-")[1]
            );

            if (number >= nextNumber) {
                nextNumber = number + 1;
            }
        }

        // Prevent reuse of deleted invoice numbers.

        const savedNumber = Number(
            localStorage.getItem("folio_next_number")
        );

        if (savedNumber > nextNumber) {
            nextNumber = savedNumber;
        }

    } catch (error) {

        invoices = [];

        message(
            "Unable to load previously saved invoices.",
            true
        );
    }
}


// ========================================
// 5. Load Predefined Services
// ========================================

function loadServices() {

    const dropdown = $("itemName");

    dropdown.innerHTML =
        '<option value="">Select a service</option>';

    for (const service of services) {

        const option = document.createElement("option");

        option.value = service.id;
        option.textContent = service.name;

        dropdown.appendChild(option);
    }
}


// Automatically display the selected service price.

function selectService() {

    const id = Number($("itemName").value);

    const service = services.find(
        item => item.id === id
    );

    $("rate").value = service ? service.rate : "";
}


// ========================================
// 6. Calculation Functions
// ========================================

// Calculate the subtotal of all services.

function getTotal() {

    let total = 0;

    for (const item of items) {
        total += item.total;
    }

    return round(total);
}


// Calculate the GST amount.

function calculateGST() {

    const gstRate = Number($("gst").value);

    return round(getTotal() * gstRate / 100);
}


// Calculate the grand total.

function grandTotal() {

    return round(getTotal() + calculateGST());
}


// ========================================
// 7. CREATE - Add Service
// ========================================

function addItem(event) {

    event.preventDefault();

    const serviceId = Number($("itemName").value);

    const service = services.find(
        item => item.id === serviceId
    );

    if (!service) {

        message("Please select a service.", true);
        return;
    }

    // Quantity is automatically set to one.

    const qty = 1;

    // Check whether the service already exists.

    const existingItem = items.find(
        item => item.itemName === service.name &&
                item.rate === service.rate
    );

    if (existingItem) {

        if (existingItem.qty >= 99999) {
            message("Maximum quantity reached.", true);
            return;
        }

        existingItem.qty += qty;

        existingItem.total = round(
            existingItem.qty * existingItem.rate
        );

    } else {

        // Create a new item object.

        const item = {
            id: generateId(),
            itemName: service.name,
            qty: qty,
            rate: service.rate,
            total: round(qty * service.rate)
        };

        items.push(item);
    }

    $("itemForm").reset();
    $("rate").value = "";

    renderItems();
    renderPreview();

    message("Service added successfully.");
}


// ========================================
// 8. READ - Display, Search and Sort Items
// ========================================

function renderItems() {

    const search = $("search").value.toLowerCase();

    const sort = $("itemSort").value;

    // Filter services using the search text.

    let result = items.filter(
        item => item.itemName.toLowerCase().includes(search)
    );

    // Sort services by their total amount.

    if (sort === "high") {

        result.sort((a, b) => b.total - a.total);

    } else if (sort === "low") {

        result.sort((a, b) => a.total - b.total);
    }

    let rows = "";

    for (const item of result) {

        rows += `
            <tr>

                <td>${safe(item.itemName)}</td>

                <td>
                    <input
                        type="number"
                        min="1"
                        max="99999"
                        step="1"
                        value="${item.qty}"
                        data-id="${safe(item.id)}"
                        aria-label="Quantity for ${safe(item.itemName)}"
                    >
                </td>

                <td>${money(item.rate)}</td>

                <td>${money(item.total)}</td>

                <td>
                    <button
                        class="danger small-button"
                        data-delete="${safe(item.id)}">
                        Delete
                    </button>
                </td>

            </tr>
        `;
    }

    if (result.length === 0) {

        rows = `
            <tr>
                <td colspan="5" class="empty">
                    No services found.
                </td>
            </tr>
        `;
    }

    $("itemsBody").innerHTML = rows;
}


// ========================================
// 9. UPDATE - Change Item Quantity
// ========================================

function updateItem(event) {

    const id = event.target.dataset.id;

    if (!id) {
        return;
    }

    const item = items.find(
        item => String(item.id) === id
    );

    if (!item) {
        return;
    }

    const qty = Number(event.target.value);

    if (!Number.isInteger(qty) ||
        qty < 1 || qty > 99999) {

        message("Enter a valid positive quantity.", true);

        renderItems();
        return;
    }

    item.qty = qty;

    // Recalculate the service total.

    item.total = round(item.qty * item.rate);

    renderItems();
    renderPreview();

    message("Quantity updated successfully.");
}


// ========================================
// 10. DELETE - Remove Item
// ========================================

function deleteItem(event) {

    const id = event.target.dataset.delete;

    if (!id) {
        return;
    }

    items = items.filter(
        item => String(item.id) !== id
    );

    renderItems();
    renderPreview();

    message("Service removed.");
}


// ========================================
// 11. Display Invoice Totals
// ========================================

function renderTotals() {

    const gstRate = $("gst").value;

    const html = `
        <div class="sum">
            <span>Subtotal</span>
            <span>${money(getTotal())}</span>
        </div>

        <div class="sum">
            <span>GST (${gstRate}%)</span>
            <span>${money(calculateGST())}</span>
        </div>

        <div class="sum grand">
            <span>Grand Total</span>
            <span>${money(grandTotal())}</span>
        </div>
    `;

    $("totals").innerHTML = html;
    $("previewTotals").innerHTML = html;
}


// ========================================
// 12. Live Invoice Preview
// ========================================

function renderPreview() {

    $("pBusiness").textContent = $("business").value;
    $("pNumber").textContent = $("number").value;

    $("pClient").textContent =
        $("client").value || "Client Name";

    $("pEmail").textContent =
        $("email").value || "Client Email";

    $("pDate").textContent =
        $("date").value || "Not selected";

    const status = $("status").value;

    $("pStatus").textContent = status;
    $("pStatus").className = "pill " + status.toLowerCase();

    let rows = "";

    for (const item of items) {

        rows += `
            <tr>
                <td>${safe(item.itemName)}</td>
                <td>${item.qty}</td>
                <td>${money(item.rate)}</td>
                <td>${money(item.total)}</td>
            </tr>
        `;
    }

    if (items.length === 0) {

        rows = `
            <tr>
                <td colspan="4" class="empty">
                    No services added.
                </td>
            </tr>
        `;
    }

    $("previewBody").innerHTML = rows;

    renderTotals();
}


// ========================================
// 13. Store Invoices in Local Storage
// ========================================

function storeInvoices(updatedInvoices) {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(updatedInvoices)
        );

        invoices = updatedInvoices;

        return true;

    } catch (error) {

        message(
            "Unable to save data in Local Storage.",
            true
        );

        return false;
    }
}


// ========================================
// 14. Validate Invoice
// ========================================

function validateInvoice() {

    if (!$("client").value.trim()) {

        message("Please enter the client name.", true);
        return false;
    }

    if (!$("date").value) {

        message("Please select an invoice date.", true);
        return false;
    }

    if (!$("email").checkValidity()) {

        message("Please enter a valid email.", true);
        return false;
    }

    if (items.length === 0) {

        message("Please add at least one service.", true);
        return false;
    }

    return true;
}


// ========================================
// 15. Save or Update Invoice
// ========================================

function saveInvoice() {

    if (!validateInvoice()) {
        return;
    }

    // Create an invoice object.

    const invoice = {

        id: editing === null ? generateId() : editing,

        number: $("number").value,
        business: $("business").value,
        client: $("client").value.trim(),
        email: $("email").value.trim(),
        date: $("date").value,
        status: $("status").value,
        gst: Number($("gst").value),

        // Create a separate copy of item objects.

        items: items.map(item => ({ ...item })),

        total: grandTotal()
    };

    let updatedInvoices;

    const isNewInvoice = editing === null;

    if (isNewInvoice) {

        updatedInvoices = [...invoices, invoice];

    } else {

        updatedInvoices = invoices.map(
            oldInvoice => oldInvoice.id === editing
                ? invoice
                : oldInvoice
        );
    }

    if (!storeInvoices(updatedInvoices)) {
        return;
    }

    if (isNewInvoice) {

        nextNumber++;

        try {

            localStorage.setItem(
                "folio_next_number",
                String(nextNumber)
            );

        } catch (error) {

            console.warn("Invoice counter could not be saved.");
        }
    }

    resetInvoice();
    showSection("history");

    message(
        isNewInvoice
            ? "Invoice saved successfully."
            : "Invoice updated successfully."
    );
}


// ========================================
// 16. Display Saved Invoices
// ========================================

function renderHistory() {

    const filter = $("filter").value;

    const search = $("clientSearch").value.toLowerCase();

    const sort = $("invoiceSort").value;

    let result = invoices.filter(invoice => {

        const matchingStatus =
            filter === "All" || invoice.status === filter;

        const matchingClient =
            invoice.client.toLowerCase().includes(search);

        return matchingStatus && matchingClient;
    });

    if (sort === "high") {

        result.sort((a, b) => b.total - a.total);

    } else {

        result.sort((a, b) => a.total - b.total);
    }

    let rows = "";

    for (const invoice of result) {

        const statusClass =
            invoice.status === "Paid" ? "paid" : "unpaid";

        rows += `
            <tr>

                <td>${safe(invoice.number)}</td>

                <td>${safe(invoice.client)}</td>

                <td>${safe(invoice.date)}</td>

                <td>${money(invoice.total)}</td>

                <td>
                    <span class="pill ${statusClass}">
                        ${safe(invoice.status)}
                    </span>
                </td>

                <td>
                    <div class="table-actions">

                        <button
                            class="secondary small-button"
                            data-edit="${safe(invoice.id)}">
                            Edit
                        </button>

                        <button
                            class="danger small-button"
                            data-remove="${safe(invoice.id)}">
                            Delete
                        </button>

                    </div>
                </td>

            </tr>
        `;
    }

    if (result.length === 0) {

        rows = `
            <tr>
                <td colspan="6" class="empty">
                    No invoices found.
                </td>
            </tr>
        `;
    }

    $("historyBody").innerHTML = rows;

    updateDashboard();
}


// ========================================
// 17. Edit Saved Invoice
// ========================================

function editInvoice(id) {

    const invoice = invoices.find(
        item => String(item.id) === String(id)
    );

    if (!invoice) {
        return;
    }

    if (items.length > 0 &&
        !confirm("Discard the current unsaved invoice changes?")) {
        return;
    }

    editing = invoice.id;

    $("number").value = invoice.number;
    $("business").value = invoice.business;
    $("client").value = invoice.client;
    $("email").value = invoice.email;
    $("date").value = invoice.date;
    $("status").value = invoice.status;
    $("gst").value = invoice.gst;

    items = invoice.items.map(item => ({ ...item }));

    $("itemForm").reset();
    $("rate").value = "";
    $("search").value = "";
    $("itemSort").value = "none";
    $("clients").value = "";

    $("save").textContent = "Update Invoice";

    renderItems();
    renderPreview();

    showSection("studio");

    message("You are editing " + invoice.number);
}


// ========================================
// 18. Delete Saved Invoice
// ========================================

function removeInvoice(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this invoice?"
    );

    if (!confirmed) {
        return;
    }

    const updatedInvoices = invoices.filter(
        invoice => String(invoice.id) !== String(id)
    );

    if (!storeInvoices(updatedInvoices)) {
        return;
    }

    if (String(editing) === String(id)) {
        resetInvoice();
    }

    renderHistory();

    message("Invoice deleted successfully.");
}


// Detect edit or delete button clicks.

function historyAction(event) {

    const editId = event.target.dataset.edit;
    const deleteId = event.target.dataset.remove;

    if (editId) {
        editInvoice(editId);
    }

    if (deleteId) {
        removeInvoice(deleteId);
    }
}


// ========================================
// 19. Payment Dashboard
// ========================================

function updateDashboard() {

    let paidTotal = 0;
    let unpaidTotal = 0;

    for (const invoice of invoices) {

        if (invoice.status === "Paid") {

            paidTotal += invoice.total;

        } else {

            unpaidTotal += invoice.total;
        }
    }

    $("count").textContent = invoices.length;

    $("paid").textContent = money(round(paidTotal));

    $("unpaid").textContent = money(round(unpaidTotal));
}


// ========================================
// 20. External API Integration
// ========================================

async function fetchClients() {

    const button = $("fetchClients");

    button.disabled = true;
    button.textContent = "Loading Clients...";

    try {

        // Send an HTTP GET request.

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {

            throw new Error("API request failed");
        }

        // Convert JSON response into JavaScript data.

        clients = await response.json();

        if (!Array.isArray(clients) || clients.length === 0) {

            throw new Error("No clients received");
        }

        const dropdown = $("clients");

        dropdown.innerHTML =
            '<option value="">Select a client</option>';

        // Add API clients to the dropdown.

        for (const client of clients) {

            const option = document.createElement("option");

            option.value = client.id;
            option.textContent = client.name;

            dropdown.appendChild(option);
        }

        dropdown.hidden = false;

        message("Sample clients fetched successfully.");

    } catch (error) {

        message(
            "Unable to fetch clients. Enter details manually.",
            true
        );

    } finally {

        button.disabled = false;
        button.textContent = "Fetch Sample Clients";
    }
}


// ========================================
// 21. Select Client from API
// ========================================

function selectClient() {

    const id = Number($("clients").value);

    const client = clients.find(
        item => item.id === id
    );

    if (!client) {
        return;
    }

    $("client").value = client.name;
    $("email").value = client.email;

    renderPreview();
}


// ========================================
// 22. Print / Save Invoice as PDF
// ========================================

function printInvoice() {

    if (!validateInvoice()) {
        return;
    }

    renderPreview();

    window.print();
}


// ========================================
// 23. Reset Invoice Form
// ========================================

function resetInvoice() {

    editing = null;
    items = [];

    $("business").value = businessName;

    $("number").value = "INV-" + nextNumber;

    $("client").value = "";
    $("email").value = "";
    $("status").value = "Unpaid";
    $("gst").value = "18";

    // Set today's local date.

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    $("date").value = `${year}-${month}-${day}`;

    $("itemForm").reset();
    $("rate").value = "";
    $("search").value = "";
    $("itemSort").value = "none";
    $("clients").value = "";

    $("save").textContent = "Save Invoice";

    renderItems();
    renderPreview();
}


// Start a fresh invoice.

function newInvoice() {

    const hasData =
        items.length > 0 ||
        $("client").value.trim() !== "";

    if (hasData &&
        !confirm("Discard the current invoice and start a new one?")) {

        return;
    }

    resetInvoice();

    message("New invoice created.");
}


// ========================================
// 24. Navigation
// ========================================

function showSection(section) {

    const isStudio = section === "studio";

    $("studio").hidden = !isStudio;
    $("history").hidden = isStudio;

    $("createTab").classList.toggle(
        "active",
        isStudio
    );

    $("historyTab").classList.toggle(
        "active",
        !isStudio
    );

    $("message").hidden = true;

    if (!isStudio) {
        renderHistory();
    }
}


// ========================================
// 25. Event Listeners
// ========================================

// Services

$("itemName").addEventListener("change", selectService);

$("itemForm").addEventListener("submit", addItem);

$("itemsBody").addEventListener("change", updateItem);

$("itemsBody").addEventListener("click", deleteItem);


// Search and sorting

$("search").addEventListener("input", renderItems);

$("itemSort").addEventListener("change", renderItems);


// Live preview

const previewFields = [
    "client",
    "email",
    "date",
    "status",
    "gst"
];

for (const field of previewFields) {

    $(field).addEventListener("input", renderPreview);
}


// Invoice actions

$("save").addEventListener("click", saveInvoice);

$("printInvoice").addEventListener("click", printInvoice);

$("newInvoice").addEventListener("click", newInvoice);


// History section

$("clientSearch").addEventListener("input", renderHistory);

$("filter").addEventListener("change", renderHistory);

$("invoiceSort").addEventListener("change", renderHistory);

$("historyBody").addEventListener("click", historyAction);


// API events

$("fetchClients").addEventListener("click", fetchClients);

$("clients").addEventListener("change", selectClient);


// Navigation events

$("createTab").addEventListener("click", function () {

    showSection("studio");
});

$("historyTab").addEventListener("click", function () {

    showSection("history");
});

$("back").addEventListener("click", function () {

    newInvoice();
    showSection("studio");
});


// ========================================
// 26. Initialize Application
// ========================================

loadInvoices();

loadServices();

resetInvoice();

renderHistory();
