# Library Activity Registration – Proof of Concept

A mobile-first web application exploring how visitors can discover and sign up for library activities through a simple digital journey.

**Live demo:** https://library-poc.vercel.app/activities  
**Repository:** https://github.com/jiramdev/library-poc

## Project Overview

This proof of concept is part of the Library 2035 Industry Project, exploring how libraries can make their activities more visible and accessible to potential visitors.

The prototype demonstrates a simplified journey from discovering an activity to completing a registration. It focuses on reducing friction and making the process clear and accessible, especially on mobile devices.

The application currently features one example activity: **Bouw je eerste indie game**.

## User Journey

1. A visitor discovers a library activity through a campaign or QR code.
2. The visitor opens the activity overview.
3. The visitor views the activity details.
4. The visitor enters their name and email address in the registration form.
5. The application displays a registration confirmation with a unique ticket reference and QR code.

## Features

- Mobile-first activity overview.
- Activity detail page with date, time, location and description.
- Registration form with required fields.
- Confirmation page displaying the participant's name.
- Generated ticket reference and QR code.
- Responsive interface with a consistent visual style.

## Technology Stack

- **Next.js** – Application framework using the App Router.
- **TypeScript** – Typed application code.
- **Tailwind CSS** – Styling and responsive layouts.
- **Lucide React** – Interface icons.
- **qrcode.react** – QR code generation.
- **Vercel** – Hosting and deployment.
- **GitHub** – Source control and version management.

## Technical Implementation

The application uses Next.js pages and a server action to handle the registration form.

When the form is submitted, the entered name and email address are processed by the server action. A ticket reference is generated, and the visitor is redirected to the confirmation page. The confirmation page displays the submitted name, ticket reference and a QR code.

The activity overview also includes a share interaction using the browser's native sharing functionality, with a clipboard fallback.

## Current Limitations

This is an early proof of concept intended to demonstrate the core interaction flow.

- Registrations are not stored in a persistent database.
- No confirmation email or SMS is sent.
- The generated ticket reference is not connected to a real ticketing or check-in system.
- The QR code on the confirmation page is a visual demonstration and is not connected to an event validation system.
- Only one example activity is currently included.

These limitations were intentional. The scope was kept small to focus on demonstrating the proposed user journey without introducing additional backend services.

## Running Locally

Clone the repository and install the dependencies:

```bash
git clone https://github.com/jiramdev/library-poc.git
cd library-poc
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Future Development

Possible next steps include:

- Connecting registrations to a database.
- Sending actual registration confirmations.
- Adding event capacity management.
- Supporting multiple activities.
- Connecting ticket QR codes to an actual check-in process.

These features are outside the scope of the current proof of concept.
