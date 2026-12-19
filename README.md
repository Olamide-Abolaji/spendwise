# SpendWise 💚


# Prompt
You are a senior frontend engineer and product designer.

We are building SpendWise, a modern personal expense tracking web application for students, young professionals and freelancers in Nigeria.

Technology: React, Vite, JavaScript, CSS and Browser Local Storage.

Requirements:
1. Professional financial dashboard.
2. Total expenses, monthly spending and transaction counts.
3. Add expenses with amount, description, category and date.
4. Edit and delete transactions.
5. Transaction history.
6. Category-based spending analytics.
7. Nigerian Naira as default currency.
8. Persist transactions using browser Local Storage.
9. Responsive desktop and mobile interface.
10. Sensible validation and empty states.

Design: Clean modern fintech interface, sidebar navigation, attractive summary cards, clear charts and transaction tables, consistent typography and spacing.

Build from scratch, propose the component structure and implementation plan, and explain your approach. Build maintainable reusable components without unnecessary dependencies.



### Personal Expense Tracker – Take Control of Your Spending

SpendWise is a modern, responsive personal expense tracking application designed to help individuals monitor their daily expenses, organise transactions and understand their spending habits.

Built with React and Vite, SpendWise provides a clean financial dashboard with spending summaries, transaction management and visual analytics, using Nigerian Naira (₦) as its default currency.

## ✨ Features

- **Financial Dashboard:** View total expenses, monthly spending and transaction summaries.
- **Expense Management:** Add, edit and delete expense records.
- **Transaction History:** View and manage recorded transactions.
- **Expense Categories:** Organise spending into categories such as Food & Groceries, Rent & Utilities, Shopping, Education and Entertainment.
- **Spending Analytics:** Visualise spending patterns through interactive charts.
- **Monthly Insights:** Monitor expenses across different months.
- **Local Data Persistence:** Save expense records using browser Local Storage.
- **Responsive Design:** Access the application across desktop and mobile devices.
- **Nigerian Naira Support:** Display financial records in ₦.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Browser Local Storage | Client-side data persistence |
| Git & GitHub | Version control and collaboration |
| AWS Amplify | Planned cloud hosting and deployment |

## 🏗️ Application Architecture

The current version uses a client-side architecture.

```text
             USER
               |
               v
        REACT APPLICATION
               |
       +-------+-------+
       |       |       |
    Dashboard Transactions Analytics
               |
               v
        APPLICATION STATE
               |
               v
        BROWSER LOCAL STORAGE
```

### Planned Cloud Architecture

The project can be extended into a serverless cloud-backed application using AWS.

```text
       React Frontend
              |
       AWS Amplify
              |
       API Gateway
              |
        AWS Lambda
              |
       DynamoDB
```

The AWS backend architecture is a planned extension, not part of the current implementation.

## 🚀 Getting Started

Follow these instructions to run SpendWise locally.

### Prerequisites

Ensure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate into the project directory**

```bash
cd spendwise
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📁 Project Structure

```text
spendwise/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── hooks/
│   ├── utils/
│   └── styles/
│
├── package.json
├── vite.config.js
└── README.md
```

## 🔒 Data & Privacy

SpendWise currently stores expense records locally in the user's browser.

- No central database is currently connected.
- Expense records are not automatically uploaded to a cloud server.
- Clearing browser storage may permanently remove locally stored records.
- The current version does not provide multi-user synchronisation.

## 🎯 Project Goals

SpendWise is also a practical demonstration of how AI coding agents can accelerate application development.

The project explores the journey from:

1. Defining an application idea.
2. Using AI coding agents to generate application code.
3. Understanding application architecture.
4. Testing and reviewing AI-generated code.
5. Managing source code with Git and GitHub.
6. Deploying applications to cloud infrastructure.

## 🔮 Future Improvements

- AWS serverless backend integration.
- Amazon DynamoDB for persistent cloud storage.
- AWS Lambda for backend processing.
- Amazon API Gateway for API management.
- User authentication and account management.
- AI-powered spending insights.
- Budget planning and financial goals.
- Custom reports and exports.

## 👨‍💻 Built By

**Olamide Abolaji**

AWS Cloud DevOps Engineer | AWS Authorized Instructor

SpendWise is being developed as part of a practical exploration of AI-assisted software development, application architecture and cloud deployment.

## 📄 License

This project is open for learning, experimentation and educational use. A formal license will be added when selected.

---

**SpendWise – Track your spending. Understand your money.** 💚
