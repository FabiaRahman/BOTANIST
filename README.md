# BOTANIST – Smart Plant Care Companion

BOTANIST is a frontend-based plant care platform designed to make plant care easier and more accessible. It brings useful plant care features together in one place, helping users explore leaf disease guidance, get basic plant care suggestions, and learn how weather conditions can affect their plants.

The project focuses on a simple, welcoming interface with support for both Bangla and English.

## Features

- **Leaf Lens:** Allows users to upload a leaf image and preview it through the interface.
- **AI Botanist:** Provides predefined plant care responses based on user keywords.
- **Weather Guide:** Displays sample weather-related information and general plant care guidance.
- **Bilingual Interface:** Users can switch between Bangla and English.
- **Responsive Design:** Designed to provide a user-friendly experience across different screen sizes.
- **Simple Navigation:** Users can move between the main features through the website navigation and feature cards.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- React Router DOM
- i18next and react-i18next

## Getting Started

To run BOTANIST on your local machine:

**1. Clone the repository**

```bash
git clone https://github.com/FabiaRahman/BOTANIST.git
```

**2. Open the project folder**

```bash
cd BOTANIST
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL shown in your terminal to view the website.

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── locales/
│   ├── bn/
│   └── en/
├── pages/
├── App.jsx
├── App.css
├── index.css
├── i18n.js
└── main.jsx
```

## Current Prototype Scope

BOTANIST is currently developed as a frontend prototype for the initial competition round.

Some features are interface demonstrations rather than fully automated services:

- Leaf Lens currently supports image selection and preview only. It does not perform actual disease detection.
- AI Botanist uses predefined, keyword-based responses. It does not connect to a live AI model.
- Weather Guide uses sample information and does not retrieve live weather data.
- The current prototype does not include a backend, database, or external API integration.

These features can be expanded in future development.

## UN Sustainable Development Goals (SDG) Alignment

BOTANIST aims to support the following United Nations Sustainable Development Goals through accessible plant care information and educational guidance.

### SDG 12: Responsible Consumption and Production

**Target 12.8 – Awareness for Sustainable Development**

BOTANIST aims to make plant care knowledge more accessible and encourage responsible, nature-friendly gardening practices through its bilingual interface and educational plant care guidance.

**Proposed project-level indicators:**

- Number of users accessing plant care educational content.
- Number of users engaging with plant care guidance.
- User knowledge improvement measured through feedback or short educational quizzes.

### SDG 13: Climate Action

**Target 13.3 – Climate Change Education and Awareness**

Through its Weather Guide, BOTANIST aims to help users understand how weather conditions can affect plants and learn climate-aware plant care practices.

**Proposed project-level indicators:**

- Number of users accessing weather-related plant care guidance.
- Percentage of users who can correctly identify appropriate plant care actions under different weather conditions, measured through user feedback or quizzes.

*Note: These are proposed project-level indicators, not official UN SDG indicators. The current prototype demonstrates the concept through sample information and frontend interactions; measurable real-world impact has not yet been established.*

## AI Tools Disclosure

AI-assisted tools, including ChatGPT, were used during development for coding guidance, debugging support, and documentation assistance. The project code and suggestions were reviewed and adapted as part of the development process.

## Future Improvements

- Actual plant disease detection and identification.
- More detailed plant care recommendations.
- Live weather information and location-based guidance.
- Expanded plant information and educational resources.
- Additional features to support everyday gardening activities.

---

**BOTANIST**  
*Making plant care simpler, one leaf at a time.*
