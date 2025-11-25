# 🚗 RideTogether - Complete Setup Guide

## 🎯 New Features Added

### 1. **Payment Integration** 💳
- Razorpay payment gateway integrated
- Users can pay online for rides
- Secure payment verification

### 2. **Real-time Chat** 💬
- Users can chat with drivers
- Message history saved
- Real-time communication

### 3. **Live Location Tracking** 📍
- Track driver's live location
- Google Maps integration
- Real-time location updates

### 4. **Forgot Password** 🔑
- Password reset functionality
- Contact support for reset

---

## 📋 Prerequisites

1. **Node.js** (v18+)
2. **MongoDB** (v4.4+)
3. **Google Maps API Key**
4. **Razorpay Account** (for payments)

---

## 🔧 Setup Instructions

### Step 1: Get API Keys

#### **Google Maps API Key**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Directions API
4. Create credentials → API Key
5. Copy the API key

#### **Razorpay Keys**
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up / Login
3. Go to Settings → API Keys
4. Generate Test Keys (for development)
5. Copy Key ID and Key Secret

### Step 2: Configure Environment Variables

#### **Backend (.env)**
```env
# Add these to carpooling-main/backend/.env

# Razorpay
RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_SECRET_KEY
```

#### **Frontend (.env)**
```env
# Add these to carpooling-main/frontend/.env

# Google Maps
VITE_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY

# Razorpay
VITE_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_ID
```

### Step 3: Install Dependencies

```bash
# Backend
cd carpooling-main/backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 4: Start Servers

```bash
# Terminal 1 - Backend
cd carpooling-main/backend
npm run dev

# Terminal 2 - Frontend
cd carpooling-main/frontend
npm run dev
```

---

## 🎮 How to Use New Features

### 💳 **Payment Flow**

1. User searches and selects a ride
2. Clicks "Book Ride" button
3. Payment modal opens with Razorpay
4. User enters card details:
   - **Test Card**: 4111 1111 1111 1111
   - **CVV**: Any 3 digits
   - **Expiry**: Any future date
5. Payment success → Ride confirmed

### 💬 **Chat with Driver**

1. After booking a ride, click "Chat with Driver"
2. Chat window opens
3. Send messages in real-time
4. Driver receives messages instantly

### 📍 **Track Driver Location**

1. After booking, click "Track Driver"
2. Google Map opens showing:
   - Your pickup location (Blue marker)
   - Driver's live location (Red marker)
   - Route between locations
3. Location updates every 10 seconds

---

## 🧪 Testing

### Test Credentials

**User Account:**
- Email: `test@ridetogether.com`
- Password: `test123`

**Driver Account:**
- Email: `hardikmishra2004@gmail.com`
- Password: (contact admin)

### Test Payment Cards

**Razorpay Test Cards:**
- Success: `4111 1111 1111 1111`
- Failure: `4000 0000 0000 0002`
- CVV: Any 3 digits
- Expiry: Any future date

---

## 📱 API Endpoints

### Payment
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify-payment` - Verify payment

### Chat
- `GET /api/chat/messages/:rideId` - Get chat messages
- `POST /api/chat/messages` - Send message

### Location
- `POST /api/location/update` - Update driver location
- `GET /api/location/:rideId/:driverId` - Get driver location

---

## 🔒 Security Notes

1. **Never commit API keys** to Git
2. Use **test keys** in development
3. Use **production keys** only in production
4. Enable **IP restrictions** on API keys
5. Set up **webhook signatures** for Razorpay

---

## 🐛 Troubleshooting

### Payment not working?
- Check Razorpay keys in `.env`
- Verify test mode is enabled
- Check browser console for errors

### Maps not loading?
- Verify Google Maps API key
- Check if APIs are enabled
- Check browser console

### Chat not working?
- Ensure MongoDB is running
- Check backend server logs
- Verify API endpoints

---

## 📞 Support

For password reset or issues:
- 📧 Email: gsamarth2004@gmail.com
- 📞 Phone: +91 9098860093

---

## 🚀 Next Steps

1. Get real API keys (not dummy keys)
2. Test all features thoroughly
3. Deploy to production
4. Enable production mode in Razorpay

---

**Built with ❤️ by the RideTogether Team**
