# LDS Technologies Website

A responsive PHP storefront for LDS Technologies with a Firebase/Firestore-ready catalog and inquiry system.

## Run locally

1. Install PHP 8.
2. From this folder, run:
   ```bash
   php -S localhost:8000
   ```
3. Open `http://localhost:8000`.

## Connect Firebase

1. Create a Firebase project and Web App.
2. In `assets/js/firebase-config.js`, replace every `YOUR_...` value with your Firebase Web App configuration.
3. Create a Firestore collection named `products`. Each product document should have:
   - `name` (string)
   - `category` (`Phones`, `Laptops`, or `Accessories`)
   - `description` (string)
   - `price` (number)
   - `badge` (string, optional)
   - `image` (URL string)
4. Create a Firestore collection named `inquiries`. The website writes submitted contact forms to it.
5. Configure Firestore security rules for your production requirements. The public Firebase configuration is not a secret.

Until Firebase is configured, the site automatically uses its built-in sample product catalog and explains that inquiries need to be completed by phone or email.
