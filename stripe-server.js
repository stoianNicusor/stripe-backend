// stripe-backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Stripe = require('stripe');

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY); 
    
app.use(cors());  // Activate CORS (allows the frontend to make requests to the backend)
app.use(express.json()); //  parse JSON


app.post('/create-checkout-session', async (req, res) => {
  const { priceId } = req.body;

        const session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: 'https://cryptoprojectredux.netlify.app/success',
        cancel_url: 'https://cryptoprojectredux.netlify.app/cancel',
        });
        res.json({ id: session.id }); // Send to front the id of the session
});

app.listen(4242, () => console.log('Server is running on http://localhost:4242'));
