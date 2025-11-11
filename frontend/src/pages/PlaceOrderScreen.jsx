import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, Card, CardContent, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Alert } from '@mui/material';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('');
  const [error, setError] = useState(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const storedCartItems = localStorage.getItem('cartItems');
    if (storedCartItems) {
      setCartItems(JSON.parse(storedCartItems));
    }

    const storedShippingAddress = localStorage.getItem('shippingAddress');
    if (storedShippingAddress) {
      setShippingAddress(JSON.parse(storedShippingAddress));
    }

    const storedPaymentMethod = localStorage.getItem('paymentMethod');
    if (storedPaymentMethod) {
      setPaymentMethod(JSON.parse(storedPaymentMethod));
    }

    if (!userInfo) {
      navigate('/login');
    }
  }, [navigate, userInfo]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = 0.15 * itemsPrice;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const placeOrderHandler = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        '/api/orders',
        {
          orderItems: cartItems,
          shippingAddress,
          paymentMethod,
          itemsPrice,
          shippingPrice,
          taxPrice,
          totalPrice,
        },
        config
      );

      localStorage.removeItem('cartItems');
      navigate(`/order/${data._id}`);
    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
    }
  };

  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Place Order
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Shipping</Typography>
              <Typography variant="body1"><strong>Address:</strong> {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}</Typography>
            </CardContent>
          </Card>

          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Payment Method</Typography>
              <Typography variant="body1"><strong>Method:</strong> {paymentMethod}</Typography>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Order Items</Typography>
              {cartItems.length === 0 ? (
                <Typography>Your cart is empty</Typography>
              ) : (
                <List>
                  {cartItems.map((item, index) => (
                    <ListItem key={index} divider>
                      <ListItemAvatar>
                        <Avatar src={item.image} alt={item.name} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={<Link to={`/product/${item.product}`}>{item.name}</Link>}
                        secondary={`${item.qty} x ₹${item.price} = ₹${(item.qty * item.price).toFixed(2)}`}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="div" sx={{ mb: 2 }}>
                Order Summary
              </Typography>
              <List>
                <ListItem disablePadding>
                  <ListItemText primary="Items" />
                  <Typography>₹{itemsPrice.toFixed(2)}</Typography>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemText primary="Shipping" />
                  <Typography>₹{shippingPrice.toFixed(2)}</Typography>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemText primary="Tax" />
                  <Typography>₹{taxPrice.toFixed(2)}</Typography>
                </ListItem>
                <Divider sx={{ my: 2 }} />
                <ListItem disablePadding>
                  <ListItemText primary="Total" />
                  <Typography variant="h6">₹{totalPrice.toFixed(2)}</Typography>
                </ListItem>
              </List>
              <Button
                type="button"
                variant="contained"
                fullWidth
                disabled={cartItems.length === 0}
                onClick={placeOrderHandler}
                sx={{ mt: 2 }}
              >
                Place Order
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PlaceOrderScreen;
