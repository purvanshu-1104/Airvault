# AirVault

A MERN Stack e-commerce platform for HVAC spare parts.

## Task 1 - Frontend Setup

Status: Completed

## Technologies

- React.js
- Vite 5.2.14
- Tailwind CSS
- Axios
- Zustand

## Project Structure

- web/public-website
- web/user-panel
- web/web-admin
- web/shared-ui

## Application Ports

- Public Website: 5173
- User Panel: 5174
- Admin Panel: 5175

## How to Run

Navigate to the respective application folder and run:

npm install

npm run dev

## Task 1 Completion

All frontend applications are configured and running successfully.

## Task 2 – Common Layout Components

### Objective

Develop reusable and responsive UI components for the AirVault Public Website, User Panel, and Admin Panel using React.js and Tailwind CSS.

### Components Implemented

| Component | Description |
|---|---|
| Header | Responsive navigation bar with brand name and mobile hamburger menu. |
| Footer | Company information, Guildford location, ABN field and copyright. |
| Button | Reusable primary button with customizable labels and click events. |
| Input | Reusable text input with customizable labels and placeholders. |
| Modal | Reusable popup dialog with multiple closing options. |
| CallButton | Fixed floating call button for customer support. |

### Shared UI Structure

```text
web/shared-ui/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   └── CallButton.jsx
└── index.js
```

### Application Integration

| Application | Port |
|---|---|
| Public Website | 5173 |
| User Panel | 5174 |
| Admin Panel | 5175 |

### Testing

- [x] Desktop responsiveness
- [x] Mobile responsiveness
- [x] Hamburger navigation
- [x] Modal opening and closing
- [x] Button click events
- [x] Text input functionality
- [x] Shared component integration
- [x] Tailwind CSS styling

### Technologies Used

- React.js
- Vite 5.2
- Tailwind CSS
- JavaScript
- React Hooks

### Backend API

No backend API or database integration is required for this task. Product and profile forms are frontend demonstrations only.

### Pending Configuration

- Official company ABN
- Official contact