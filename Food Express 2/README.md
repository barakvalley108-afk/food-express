# Food Express Multi-Shop

Folder:

```text
C:\Users\USER\OneDrive\Documents\Food Express 2
```

Food Express is a VS Code-friendly multi-shop food ordering app. It has public customer ordering, shop selection, food search, COD/UPI payment choice, fixed delivery charge, private Super Admin, Restaurant, and Delivery panels.

## Run In VS Code

1. Open this folder in VS Code.
2. Open the VS Code terminal.
3. Run one of these:

```powershell
npm start
```

If `node` or `npm` is not recognized on your PC, run:

```powershell
.\start-food-express.bat
```

4. Open:

```text
http://localhost:3000
```

Customer/user app only:

```text
http://localhost:3000/
```

Private panel links:

```text
http://localhost:3000/super-admin
http://localhost:3000/restaurant-panel
http://localhost:3000/delivery-panel
```

## Demo Private Logins

Super Admin can manage all shops and decide restaurant/delivery panel users:

```text
Koron2013 / Msdhoni@7
```

Restaurant panel users can manage only their own restaurant, UPI ID, delivery charge, menu, food prices, and orders:

```text
spice / spice@123
bengal / bengal@123
tandoor / tandoor@123
```

Delivery panel user:

```text
spice-delivery / delivery@123
```

## Included

- Multi-shop customer ordering
- Customer can order without login/signup
- Customer app asks for delivery address on entry and allows ordering only when the address matches Lalabazar, Assam / PIN 788163 service areas
- Outside service area, the app shows `We are currently not available at your city`, contact number `7099850326`, and a Done button
- Service areas include Lala Pt-I, Lala Pt-II, Betlapar, Umednagar, Niamatpur, Aynakhal, Dhanipur, Kalachera, Kaiya Grant, Mahamadpur, Chandrapur, Dhalchera, Gaglachera, Jalalpur, Joykrishnapur, Lakshinagar, Monachura Grant, Saidpur, Sarbanandapur, Sheralipur, Tantoo, Uttarjashabad, Vichingcha, Nimaichandpur, Rajyeswarpur, Kitterbond, Gobil, Bangalpur, Behul, Moragang, and Paglanala
- Customer order history with order tracking is saved in the same phone/browser
- Default language English, plus Hindi and Bengali
- Search shops and food
- COD and UPI payment options with fixed total amount
- Delivery charge default: Rs 20 per shop
- Shop-wise phone number and UPI ID
- COD order does not show QR
- UPI shows the exact amount QR before submit; customer pays first, then places the order
- WhatsApp order notification link for the selected shop
- Super Admin panel can add/edit/delete shops, see shop count, create/remove restaurant or delivery panel users, and view/reset their passwords
- Private panel login is locked by panel type, so a restaurant ID cannot open delivery or super admin panels
- Restaurant panel can edit its UPI ID, delivery charge, food listing, food price, and orders
- Restaurant order status is limited up to `Out for delivery`
- Delivery panel can mark orders out for delivery or delivered
- Restaurant and delivery panels can show phone/browser notifications for new orders when the panel is open and notifications are enabled
- Data saves locally in the `data` folder after the server runs

## Phone Notifications

Open the Restaurant or Delivery panel on the phone, login, then tap `Enable phone notifications`. Keep that panel open in the browser. New orders are checked automatically and the phone can show a browser notification, sound, and vibration.

For notifications when the browser/app is fully closed, connect Firebase Cloud Messaging, WhatsApp Business API, or another push service.

## Host As Website

This project needs Node.js hosting because it has API routes, private panels, and local JSON data.

Recommended simple hosting: Render Web Service.

1. Create a GitHub account and upload this folder as a repository.
2. Open Render and create a new `Web Service`.
3. Connect your GitHub repository.
4. Use these settings:

```text
Runtime: Node
Build Command: npm install
Start Command: npm start
Health Check Path: /healthz
```

This repo also includes `render.yaml`, so Render can read the deploy settings automatically.

After deploy, Render will give a public website URL like:

```text
https://food-express.onrender.com
```

Private panel URLs after hosting:

```text
https://your-site.onrender.com/super-admin
https://your-site.onrender.com/restaurant-panel
https://your-site.onrender.com/delivery-panel
```

Important: free hosting may reset local JSON data on redeploy/restart. For a real business website, connect a database or paid persistent disk.

## Important

This is a local VS Code starter. For a real public app with secure live users, phone push notifications, online UPI gateway confirmation, and multiple devices, connect it to a hosted backend, database, and services like WhatsApp Business API or Firebase notifications.
