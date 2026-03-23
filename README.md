# Orders Management System

A modern, responsive web application for managing customer orders built with React and Vite. This application allows users to create and track orders with customer information, service types, and preferred pickup slots.

##  Features

- **Order Creation**: Create new orders with customer details
- **Form Validation**: Real-time validation with error messages
- **Service Types**: Select from available service options (A, B, C)
- **Pickup Slots**: Choose preferred pickup timing
- **Order History**: View all created orders with timestamps
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with proper form styling

##  Tech Stack

- **Frontend**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Styling**: CSS with CSS Variables
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

##  Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

You can check if you have them installed by running:
```bash
node --version
npm --version
```

##  Getting Started

Follow these steps to get the project running on your local machine:

### 1. Clone the Repository

```bash
git clone <repository-url>
cd orders
```

### 2. Install Dependencies

```bash
npm install
```

This will install all the required dependencies listed in `package.json`.

### 3. Start the Development Server

```bash
npm run dev
```

The application will start running at `http://localhost:5173` (default Vite port).

### 4. Open in Browser

Open your web browser and navigate to `http://localhost:5173` to see the application.

##  Usage

### Creating an Order

1. **Fill Customer Information**:
   - Enter customer name (required)
   - Enter phone number (required)
   - Enter address (optional)

2. **Select Service Type**:
   - Choose from available service options: A, B, or C

3. **Choose Pickup Slot**:
   - Select preferred pickup timing:
     - Today Evening
     - Tomorrow Morning
     - Tomorrow Evening
     - Next Week

4. **Submit Order**:
   - Click "Create Order" button
   - Form validates all required fields
   - Order appears in the orders list

### Viewing Orders

- All created orders are displayed below the form
- Each order shows:
  - Customer name
  - Phone number
  - Address
  - Service type
  - Pickup slot
  - Creation timestamp

##  Project Structure

```
orders/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── App.css          # Component styles
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles and CSS variables
│   └── main.jsx         # Application entry point
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration
└── README.md           # This file
```

##  Styling

The application uses a modern design system with:

- **CSS Variables**: For consistent theming and easy customization
- **Responsive Design**: Adapts to different screen sizes
- **Dark Mode Support**: Automatic dark/light mode based on system preference
- **Form Validation**: Visual feedback for form errors
- **Accessible Colors**: Proper contrast ratios for readability

##  Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

##  Key Components

### App.jsx
The main component containing:
- Order form with validation
- Order list display
- State management for orders and form data

### Form Features
- Real-time validation
- Error message display
- Form reset after successful submission
- Placeholder text with gray styling

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

##  Validation Rules

- **Customer Name**: Required, cannot be empty
- **Phone Number**: Required, cannot be empty
- **Service Type**: Must select A, B, or C
- **Pickup Slot**: Must select a valid time slot

##  Future Enhancements

Potential improvements for the application:
- Order editing and deletion
- Order search and filtering
- Data persistence (localStorage/database)
- Order status tracking
- Export orders to CSV/PDF
- User authentication
- Admin dashboard
