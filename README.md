# MicroSave Platform 🚀

A scalable micro-savings platform built on the **Stellar Blockchain**.

## Project Overview
MicroSave enables users to automatically save small amounts of money into a secure, blockchain-managed wallet. Leveraging the speed and low cost of the Stellar network, the platform provides a seamless experience for building financial resilience.

## Tech Stack
-   **Frontend**: [Next.js](https://nextjs.org/) (App Router, TypeScript)
-   **Backend**: [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/) (TypeScript)
-   **Blockchain**: [Stellar SDK](https://stellar.org/)
-   **Database**: [MongoDB](https://www.mongodb.com/) (Mongoose)
-   **Monorepo**: NPM Workspaces

## Repository Structure
-   `/client`: Next.js frontend application.
-   `/server`: Express.js backend API.
-   `/stellar`: Dedicated module for Stellar blockchain logic.

## Getting Started

### Prerequisites
-   Node.js v18+
-   MongoDB instance (local or Atlas)
-   Stellar Account (Testnet for development)

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/Stephan-Thomas/micro-save.git
    cd micro-save
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables:
    ```bash
    cp .env.example .env
    ```

### Running the Application (Development)
To run all services in development mode:
```bash
npm run dev
```

## Missing Features & TODOs
-   [ ]   **Real-time Transactions**: Implement webhooks or polling for transaction status.
-   [ ]   **Automated Savings**: Logic for "round-up" or scheduled deposits.
-   [ ]   **Security**: Implement JWT-based authentication and secure secret management for Stellar keys.
-   [ ]   **Mobile**: React Native or responsive PWA enhancements.

## License
ISC
