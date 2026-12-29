
<div align="center">

# IEEE STUDENT BRANCH MGIT

### The Digital Hub for IEEE MGIT

*A unified digital platform connecting student communities, technical societies, events, and innovation at Mahatma Gandhi Institute of Technology.*

<br/>

[![Status](https://img.shields.io/badge/Project-In%20Development-0A7EA4?style=for-the-badge)](https://github.com/skgn07/ieee-mgit)
[![Institution](https://img.shields.io/badge/Institution-MGIT-243B53?style=for-the-badge)](https://mgit.ac.in/)
[![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/)
[![License](https://img.shields.io/badge/License-MIT-2E8B57?style=for-the-badge)](LICENSE)

<br/>

**[Explore Repository](https://github.com/skgn07/ieee-mgit)**
&nbsp; · &nbsp;
**[Report an Issue](https://github.com/skgn07/ieee-mgit/issues)**

</div>

---

## Overview

The **IEEE Student Branch MGIT Digital Platform** is a long-term web and mobile application initiative aimed at establishing a centralised online presence for the IEEE Student Branch at Mahatma Gandhi Institute of Technology, Hyderabad.

The platform is envisioned as a common digital space for the branch, its technical societies, affinity groups, members, and activities.

Rather than functioning as a conventional static website, the project is being developed with a scalable, modular architecture that can evolve into a comprehensive student community management platform.

## Vision

> One branch. Multiple communities. A unified digital experience.

The platform aims to:

- Establish a consistent digital identity for IEEE Student Branch MGIT.
- Bring technical societies and affinity groups under one platform.
- Provide a central space for events, announcements, and activities.
- Maintain accessible information about student leadership and committees.
- Support future membership and event-management workflows.
- Build a foundation that successive student committees can maintain and extend.

## Platform Architecture

The platform is planned around four interconnected areas:

| Module | Scope |
| :--- | :--- |
| **Student Branch** | Branch overview, leadership, announcements, and membership information. |
| **Technical Societies** | Individual society profiles, activities, leadership, and events. |
| **Affinity Groups** | Dedicated spaces for affinity groups and their initiatives. |
| **Events & Community** | Event listings, registrations, updates, and historical activities. |

## Technology Stack

The project is being developed progressively, following the Web and Mobile Applications laboratory curriculum.

<div align="center">

| Layer | Technologies |
| :--- | :--- |
| Frontend | HTML5, CSS3, JavaScript |
| UI Framework | Bootstrap |
| Backend | Node.js, Express.js |
| Database | SQLite |
| Mobile Application | Flutter, Dart |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

</div>

## Repository Structure

```text
ieee-mgit/
│
├── web/                        # Web application
│   ├── assets/
│   │   ├── images/
│   │   │   ├── logos/
│   │   │   ├── events/
│   │   │   ├── team/
│   │   │   └── societies/
│   │   └── icons/
│   │
│   ├── css/                    # Stylesheets
│   ├── js/                     # Frontend JavaScript
│   ├── pages/                  # Additional web pages
│   └── index.html              # Main entry point
│
├── backend/                    # Server-side application
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── middleware/
│   ├── data/
│   └── database/
│
├── mobile/
│   └── flutter_app/            # Flutter application
│
├── docs/
│   ├── design/                 # Design documentation
│   ├── api/                    # API documentation
│   └── lab-record/             # Laboratory documentation
│
├── tests/                      # Project tests
├── .github/
│   └── workflows/              # GitHub Actions
│
├── README.md
├── .gitignore
└── LICENSE
```

## Development Roadmap

The project will be built in stages, with each stage introducing concepts and technologies as they are covered in the laboratory curriculum.

- [x] Project conception and architecture planning
- [x] Development environment setup
- [x] Repository structure and Git initialisation
- [x] Initial semantic HTML homepage
- [x] GitHub repository setup and remote integration
- [ ] Responsive styling with CSS
- [ ] JavaScript functionality and DOM interaction
- [ ] Multi-page website development
- [ ] Bootstrap integration
- [ ] Backend development using Node.js and Express
- [ ] Database integration using SQLite
- [ ] Flutter mobile application
- [ ] API integration between web, backend, and mobile
- [ ] Testing, refinement, and deployment

## Getting Started

### Prerequisites

Ensure the following tools are installed:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)

### Clone the Repository

```bash
git clone git@github.com:skgn07/ieee-mgit.git
cd ieee-mgit
```

### Run the Current Website

Open the project in Visual Studio Code:

```bash
code .
```

Open `web/index.html` using the Live Server extension to preview the current frontend in your browser.

> **Note:** The current implementation is an initial static HTML frontend. Backend services, database functionality, and mobile application components will be introduced in subsequent development stages.

## Development Philosophy

The project follows a few guiding principles:

- **Modularity:** Keep components and application responsibilities organised.
- **Scalability:** Design the architecture to accommodate future societies, committees, and features.
- **Maintainability:** Make the codebase understandable and manageable for future student teams.
- **Authenticity:** Represent the IEEE Student Branch MGIT and its activities accurately.
- **Progressive Development:** Build and integrate technologies incrementally.

## Contributing

Contributions, suggestions, and improvements are welcome.

For proposed changes:

1. Fork the repository.
2. Create a feature branch.
3. Implement and test your changes.
4. Submit a pull request with a clear description.

For major changes, open an issue first to discuss the proposed implementation.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

### IEEE Student Branch MGIT

**Mahatma Gandhi Institute of Technology · Hyderabad, India**

*Connecting technology, people, and possibilities.*

<br/>

[GitHub Repository](https://github.com/skgn07/ieee-mgit)

</div>
