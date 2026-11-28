
<div align="center">

<img src="logo.svg" width="85" alt="Folio Logo">

# folio.

### Your work deserves better invoices.

A simple, responsive invoice management application
built for freelancers and small businesses.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/Storage-LocalStorage-48e5b0?style=flat-square)
![REST API](https://img.shields.io/badge/API-REST-303432?style=flat-square)

</div>

---

## Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Launch_Folio-176b65?style=for-the-badge&logo=vercel&logoColor=white)](https://folio-invoice-generator.vercel.app/)

Experience Folio directly in your browser.
No installation or setup required.

## About the Project

Folio is a web-based Freelance Invoice Generator
designed for a sample digital service company,
Pixel Studio.

It simplifies invoice creation by providing
predefined services, automatic pricing, GST
calculations, client management and payment tracking.

The application eliminates repetitive manual
calculations and stores invoices locally for
future reference.

Built entirely using HTML, CSS and vanilla JavaScript.

## Features

- Predefined service catalogue with fixed prices
- Automatic quantity and price calculations
- Create, read, update and delete invoice items
- Search and sort services
- Automatic GST and grand total calculation
- Real-time invoice preview
- Client data fetching through an external REST API
- Save and edit previous invoices
- Paid and unpaid payment filters
- Payment tracking dashboard
- Print or save invoices as PDF
- Persistent browser Local Storage
- Responsive dark-themed user interface

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and forms |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application logic and CRUD |
| Fetch API | External client data retrieval |
| Local Storage | Persistent invoice storage |
| JSONPlaceholder | Demonstration client API |

## Service Catalogue

| Service | Price |
|---------|------:|
| Website Design | ₹10,000 |
| Logo Design | ₹1,500 |
| Website Maintenance | ₹500 |
| Social Media Design | ₹800 |
| SEO Optimization | ₹3,000 |

## Project Structure

```text
Folio/
├── index.html    # Application structure
├── style.css     # Styling and responsiveness
├── script.js     # Application functionality
├── logo.svg      # Custom logo
└── README.md     # Project documentation
```

## Getting Started

1. Clone this repository or download its ZIP file.
2. Open the project folder in VS Code.
3. Open index.html using the Live Server extension
   or directly in your browser.
4. Start creating invoices.

No backend, package installation or database
configuration is required.

An internet connection is required only when
fetching sample clients or loading external badges.

## How It Works

1. Enter client information or fetch sample clients.
2. Select a service from the catalogue.
3. The predefined service price is filled automatically.
4. Add the service and modify its quantity if required.
5. Select the applicable GST rate.
6. Preview the automatically calculated invoice.
7. Save the invoice or print it as a PDF.
8. Manage previous invoices through Saved Invoices.

## CRUD Operations

| Operation | Implementation |
|-----------|----------------|
| Create | Add a service or save an invoice |
| Read | Display, search, filter and sort records |
| Update | Modify quantities or saved invoices |
| Delete | Remove services or saved invoices |

Each service item follows this object structure:

```javascript
{
    id: "unique-id",
    itemName: "Website Design",
    qty: 2,
    rate: 10000,
    total: 20000
}
```

## Calculation Logic

```text
Item Total = Quantity × Rate

Subtotal = Sum of all item totals

GST = Subtotal × GST Rate / 100

Grand Total = Subtotal + GST
```

## API Integration

The application uses the JSONPlaceholder REST API.

Endpoint:

https://jsonplaceholder.typicode.com/users

JavaScript Fetch API and async/await are used
to retrieve sample client information.

The try-catch block handles network and API errors.
Users can enter client details manually if the
API is unavailable.

## Application Flow

```mermaid
flowchart TD
    A[Enter Client Details] --> B[Select Service]
    B --> C[Add Service]
    C --> D[Calculate Subtotal]
    D --> E[Calculate GST]
    E --> F[Live Invoice Preview]
    F --> G[Save Invoice]
    F --> H[Print or Save PDF]
    G --> I[Local Storage]
    I --> J[Saved Invoices]
    J --> K[Edit or Delete]
    K --> I
```

## Test Cases

| Test | Input | Expected Result |
|------|-------|-----------------|
| Create invoice | Website Design + Logo Design, 18% GST | ₹13,570 |
| Update quantity | Website Design qty 2, Logo qty 1, 18% GST | ₹25,370 |
| Delete item | Remove website, keep logo, 18% GST | ₹1,770 |
| Filter payments | Select Paid | Only paid invoices displayed |
| Local Storage | Save invoice and refresh | Invoice remains available |
| API failure | Disconnect internet and fetch | Error message displayed |
| Print invoice | Click Print / Save PDF | Invoice-only print layout |

## Syllabus Concepts Covered

- Semantic HTML5 elements, forms, tables and lists
- Images and hyperlinks
- CSS selectors, Flexbox and Grid
- Media queries and responsive design
- Pseudo-classes, transitions and transforms
- JavaScript variables, functions, loops and conditions
- Arrays, objects and array methods
- DOM manipulation and event listeners
- CRUD and data validation
- Local Storage and JSON
- Fetch API, async/await and exception handling

## Deployment

Folio can be hosted using GitHub Pages,
Netlify or any static website hosting service.

### GitHub Pages

1. Upload the project files to a GitHub repository.
2. Open the repository Settings.
3. Select Pages from the sidebar.
4. Choose Deploy from a branch.
5. Select main and / (root).
6. Click Save.

GitHub will provide a live website URL
after the deployment completes.

## Limitations

- Designed for a single business.
- Invoices are stored in the current browser only.
- No login, authentication or cloud synchronization.
- The external API provides fictional client data.
- GST calculations are educational and do not
  guarantee statutory tax invoice compliance.
- Payment status is entered manually.

## Future Improvements

- Secure user authentication
- Cloud database integration
- Custom service management
- Real client database
- Online payment integration

## Academic Information

**Course:** Web Development Foundations (CSB215)

**Project Type:** Individual

**University:** Lovely Professional University

**Programme:** B.Tech CSE - Generative AI

**Developer:** Riyansh Aggarwal

---

<div align="center">

Built with HTML, CSS and JavaScript.

**Simple. Functional. Professional.**

</div>
