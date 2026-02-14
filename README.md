<img width="1835" height="884" alt="Screenshot 2026-01-27 155938" src="https://github.com/user-attachments/assets/de5defe4-4b29-40c5-8505-f207bc22629a" /># DZ-RENTIT-MARKET-PLACE 🚀

DZ-RENTIT-MARKET-PLACE is a peer-to-peer online platform designed to facilitate the rental of items between individuals. It provides a secure and intuitive interface for users to list items for rent, discover and rent items from other users, and manage all rental transactions.

This project was developed as part of an academic university project (1CS).

---

## 🌟 Features

*   **User Registration & Authentication:** Securely create accounts and log in to manage your rentals.
*   **Item Listing:** Easily list items available for rent with detailed descriptions and images.
*   **Item Discovery:** Browse and search for a wide variety of items available for rent in your area.
*   **Rental Management:** Track your active rentals, pending requests, and past transactions.
*   **Secure Transactions:** Facilitates secure payment and rental agreements between users.
*   **Intuitive Interface:** User-friendly design for a seamless rental experience.

---

## 🛠️ Installation

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm or yarn (or pnpm)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/salimbdi/DZ-RENTIT-MARKET-PLACE.git
    cd DZ-RENTIT-MARKET-PLACE
    ```

2.  **Install dependencies:**
    Navigate to the `front` directory and install the project dependencies.

    ```bash
    cd front
    # Using npm
    npm install
    # Or using yarn
    # yarn install
    # Or using pnpm
    # pnpm install
    ```

    *Note: The project structure suggests a monorepo or a frontend-centric setup. Adjustments might be needed if a separate backend installation is required.*

3.  **Environment Variables:**
    Create a `.env` file in the root of the `front` directory and configure your environment variables. Refer to any existing `.env.example` files if available.

    ```
    # Example .env file (adjust as per your project's needs)
    NEXT_PUBLIC_API_URL=http://localhost:5000 # Example API URL
    ```

4.  **Run the development server:**
    ```bash
    # Using npm
    npm run dev
    # Or using yarn
    # yarn dev
    # Or using pnpm
    # pnpm dev
    ```

    The application will be available at `http://localhost:3000` (or the port specified in `next.config.mjs`).

---

## 💡 Usage

Once the development server is running, you can access the application via your web browser.

### Key Actions

*   **Browsing Items:** Navigate to the main page to see available items for rent.
*   **Searching:** Utilize the search bar to find specific items.
*   **Listing an Item:** If you are logged in, navigate to the "List Item" section to add your own items for rent.
*   **Renting an Item:** Click on an item to view details and initiate the rental process.
*   **Managing Your Rentals:** Access your user dashboard to view items you are renting or have listed.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improving DZ-RENTIT-MARKET-PLACE, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some Amazingfeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## ⚖️ License

This project is not currently under any specified license.

---

<p align="center">
  <a href="https://readmeforge.app?utm_source=badge">
    <img src="https://readmeforge.app/badge.svg" alt="Made with ReadmeForge" height="20">
  </a>
</p>
