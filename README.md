# FinanceFlow

FinanceFlow is a modern, responsive personal finance tracking application designed to help you manage your income and expenses with ease. Built with a powerful tech stack, it offers intelligent insights and a user-friendly interface to give you a clear overview of your financial health.

## Core Features

### 1. Authentication & User Management
- **Secure Sign-up & Login**: Users can create an account or log in using Firebase Authentication.
- **Persistent Sessions**: User sessions are securely managed, keeping you logged in.
- **Demo Mode**: The login page is pre-filled with demo credentials for easy access.

### 2. Transaction Management
- **Add Transactions**: Quickly add new income or expense records with details like amount, type, category, date, and notes.
- **Edit & Delete**: Easily modify or remove transactions from the transactions list.
- **Bulk Delete**: Select and delete multiple transactions at once.
- **Recurring Transactions**: Set up automated monthly transactions (e.g., salary, rent) that are generated automatically.

### 3. Dashboard & Calendar View
- **Financial Overview**: The dashboard displays key metrics for the current month, including total income, total expenses, and current balance.
- **Transaction Calendar**: A visual calendar highlights days with financial activity. Clicking a day filters the transaction list to show only the records for that date.
- **Recent Transactions**: A summarized list of your most recent transactions for a quick glance.

### 4. AI-Powered Analysis
- **Monthly Spending Breakdown**: An interactive pie chart visualizes your expense distribution across different categories for the selected month.
- **AI-Generated Insights**: With the click of a button, get smart, human-readable insights and advice about your spending habits for the current month, powered by Generative AI.
- **Financial Chat Assistant**: Ask questions about your finances in plain English (e.g., "How much did I spend on food this month?") and get instant answers from an AI assistant.
- **Monthly Trends**: A bar chart shows your income vs. expense trends over the last six months.

### 5. Categorization & Budgeting
- **Default & Custom Categories**: Comes with a set of default categories (Food, Rent, Salary, etc.) and allows you to create your own custom categories for both income and expenses.
- **Monthly Budgets**: Set monthly spending budgets for your expense categories in the settings.
- **Budget Tracking**: The Analysis page shows your spending progress against your set budgets, with visual indicators for how close you are to your limits.

### 6. Settings & Customization
- **Theme Toggle**: Switch between a beautiful light mode and a sleek dark mode. The theme is persisted across sessions.
- **Category Management**: View, add, and delete your custom transaction categories.
- **Budget Management**: Set and update monthly budgets for each expense category.
- **Account Management**: View your account details and log out securely.

### 7. Responsive Design
- **Mobile-First**: The entire application is designed to be fully functional and look great on all devices, from mobile phones to desktop computers.
- **Responsive Data Tables**: The transaction list intelligently adapts to smaller screens, with horizontal scrolling enabled to ensure all data is accessible without breaking the layout.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Firestore, Authentication)
- **Generative AI**: [Google's Genkit](https://firebase.google.com/docs/genkit)
- **Charts**: [Recharts](https://recharts.org/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd financeflow
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Development Server
1. Create a `.env` file in the root of the project and add your Firebase configuration details.
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

