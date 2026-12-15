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
   - `category` (`Phones`, `Tablets`, `Laptops`, or `Accessories`)
   - `description` (string)
   - `price` (number)
   - `badge` (string, optional)
   - `image` (URL string)
4. Configure Firestore security rules for your production requirements. The public Firebase configuration is not a secret.

Until Firebase is configured, the site automatically uses its built-in sample product catalog.

## Inquiry email delivery

The contact form sends submissions to `info.ldstechnologies@gmail.com` through FormSubmit. On the first submission, FormSubmit sends an activation email to that address; confirm it before expecting inquiries to arrive.
