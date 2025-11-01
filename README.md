GREENLAB DIAMONDS
------------------------

This project is a single-page jewellery shopping web application built using React, Tailwind CSS, ShadCN UI, and Redux Toolkit.
It displays jewellery products from an API, allows category filtering, price sorting, and searching, shows product details in a modal,
and manages a wishlist that is saved in local storage.

------------------------------------------------------------
TECH STACK
------------------------------------------------------------
- React (Vite)
- Tailwind CSS
- ShadCN UI
- Redux Toolkit
- MockAPI (for product data provided in notes assignment task)

------------------------------------------------------------
FEATURES
------------------------------------------------------------
1. HOME PAGE
   - Header with categories: Rings, Bracelets, Earrings
   - Sections: Shop by Category, New Arrivals, All Products, About Us, and Footer

2. PRODUCT LISTING
   - Jewellery items displayed in a responsive grid
   - Each product shows an image, name, price, and category
   - Data fetched from the API below

3. FILTERING & SORTING
   - Filter by category
   - Sort by price (Low → High / High → Low)
   - Search bar to find products by name and you check them in all   product section

4. PRODUCT DETAILS MODAL
   - Opens when clicking a product
   - Shows image, name, description, price, "Add to Wishlist" and "Close" button

5. WISHLIST
   - Managed using Redux Toolkit
   - Opens in a side drawer
   - Add or remove items
   - Wishlist persisted in localStorage

6. LOADING SKELETON
   - Displays placeholder cards while fetching data

------------------------------------------------------------
API USED
------------------------------------------------------------
https://69048d076b8dabde49642ef7.mockapi.io/api/jewel/product

------------------------------------------------------------
HOW TO SETUP AND RUN THE PROJECT
------------------------------------------------------------
1. Clone or unzip the project folder
   git clone https://github.com/Amit-7032/greenlab-diamonds.git
   cd greenlab-diamonds

2. Install all required dependencies
   npm install

3. Start the development server
   npm run dev

4. Open the app in your browser
   After starting, open the link shown in the terminal (usually http://localhost:5173)

5. (Optional) Build for production
   npm run build

6. (Optional) Preview the production build
   npm run preview

------------------------------------------------------------
API FUNCTIONALITY
------------------------------------------------------------
- Products are fetched from the MockAPI endpoint above.
- Each product includes ID, name, category, price, and image.
- Wishlist data is stored locally on the user's device using localStorage.

------------------------------------------------------------
AUTHOR
------------------------------------------------------------
Amit
Front-End Developer (React JS)
GitHub: https://github.com/Amit-7032