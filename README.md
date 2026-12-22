# Swasth ID

**A frontend prototype for a unified digital healthcare identity platform.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Academic%20Prototype-blue?style=flat-square)

Swasth ID is an early-stage healthcare identity concept built as a first-semester academic project. It explores how patients and doctors could use a single digital identity to manage profile details and appointment workflows through a clean, responsive web interface.

> [!CAUTION]
> **Prototype only — do not enter real data.** Do not use real Aadhaar numbers, passwords, contact details, or health information. This project is a browser-side demonstration, not a live healthcare service, and stores entered values in `localStorage` without encryption.

---

## Features

- **Patient & Doctor Registration** — Separate registration flows with client-side form validation.
- **Simulated Login** — Sign in using a Swasth ID or Aadhaar input (simulated in the browser).
- **Health Profile** — Manage basic personal and healthcare-related details.
- **Appointment Management** — Book appointments, view history, filter entries, and cancel bookings.
- **Responsive UI** — Clean navigation and layouts styled for desktop and mobile viewports.
- **Client-Side State** — Prototype persistence powered by browser `localStorage` (no backend required).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript |
| State (Prototype) | Browser `localStorage` |

---

## Getting Started

This is a static frontend project with no build step or package dependencies.

### Option 1: Open directly

1. Clone this repository:
   ```bash
   git clone https://github.com/Ishaanj2007/swasth-id.git
   cd swasth-id
   ```
2. Open `index.html` in your browser.

### Option 2: Run with a local server

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

---

## Project Structure

```text
swasth-id/
├── index.html                  # Landing page (root for GitHub Pages)
├── pages/
│   ├── loginpage.html          # Login page (simulated)
│   ├── regipage.html           # Registration page (patient & doctor)
│   ├── profilepage.html        # User profile page
│   └── appointment_pge.html    # Appointment booking & history
├── assets/
│   ├── css/
│   │   ├── SID.css             # Shared styles
│   │   ├── main.css            # Landing page styles
│   │   ├── loginpage.css       # Login page styles
│   │   ├── regipage.css        # Registration page styles
│   │   ├── profilepage.css     # Profile page styles
│   │   └── appointment.css     # Appointment page styles
│   └── js/
│       └── SID.js              # Shared application logic & localStorage state
├── docs/
│   ├── Project-Synopsis.docx
│   └── RESEARCH-DATA-NOTE.md
├── .gitignore
└── README.md
```

---

## Documentation & Privacy

- The original academic project synopsis is available in [`docs/Project-Synopsis.docx`](docs/Project-Synopsis.docx).
- See [`docs/RESEARCH-DATA-NOTE.md`](docs/RESEARCH-DATA-NOTE.md) for why the raw survey response workbook is intentionally excluded from this public repository (it contains respondent names and demographic responses).

---

## Important Limitations

This repository is a frontend demonstration, **not** a production healthcare system:

- No backend server, database, or real authentication.
- Registration, login, profiles, and appointments are simulated in the browser.
- Entered credentials and identifiers are stored in plain browser `localStorage` and can be inspected by anyone with access to that browser profile.
- Aadhaar verification, DigiLocker integration, doctor verification, encrypted storage, and real medical-record sharing are **not implemented**.

---

## Roadmap (Future Scope)

Ideas identified for potential future development beyond this prototype:

- Backend API and database integration
- Secure authentication and encrypted storage
- Medical report uploads and sharing
- DigiLocker integration
- Dedicated doctor dashboards
- Cloud deployment
