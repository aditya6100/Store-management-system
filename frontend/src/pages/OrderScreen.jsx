import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, Card, CardContent, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Alert, CircularProgress } from '@mui/material';

const OrderScreen = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get(`/api/orders/${id}`, config);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message
          ? err.response.data.message
          : err.message);
        setLoading(false);
      }
    };

    if (!order || order._id !== id) {
      fetchOrder();
    }
  }, [order, id, userInfo]);

  const payHandler = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      // In a real app, paymentResult would come from a payment gateway
      const paymentResult = { id: 'simulated-payment-id', status: 'COMPLETED', update_time: Date.now(), email_address: userInfo.email };
      await axios.put(`/api/orders/${id}/pay`, paymentResult, config);
      const { data } = await axios.get(`/api/orders/${id}`, config); // Refetch order
      setOrder(data);
    } catch (err) {
      setError(err.response && err.response.data.message
        ? err.response.data.message
        : err.message);
    }
  };

  return (
    <Container sx={{ py: 8 }}>
      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : order ? (
        <>
          <Typography variant="h4" component="h1" gutterBottom>
            Order {order._id}
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Shipping</Typography>
                  <Typography variant="body1"><strong>Name:</strong> {order.user.name}</Typography>
                  <Typography variant="body1"><strong>Email:</strong> <a href={`mailto:${order.user.email}`}>{order.user.email}</a></Typography>
                  <Typography variant="body1"><strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</Typography>
                  {order.isDelivered ? (
                    <Alert severity="success" sx={{ mt: 2 }}>Delivered on {order.deliveredAt.substring(0, 10)}</Alert>
                  ) : (
                    <Alert severity="error" sx={{ mt: 2 }}>Not Delivered</Alert>
                  )}
                </CardContent>
              </Card>

              <Card sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Payment Method</Typography>
                  <Typography variant="body1"><strong>Method:</strong> {order.paymentMethod}</Typography>
                  {order.isPaid ? (
                    <Alert severity="success" sx={{ mt: 2 }}>Paid on {order.paidAt.substring(0, 10)}</Alert>
                  ) : (
                    <Alert severity="error" sx={{ mt: 2 }}>Not Paid</Alert>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Order Items</Typography>
                  {order.orderItems.length === 0 ? (
                    <Typography>Order is empty</Typography>
                  ) : (
                    <List>
                      {order.orderItems.map((item, index) => (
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
                      <Typography>₹{order.itemsPrice.toFixed(2)}</Typography>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemText primary="Shipping" />
                      <Typography>₹{order.shippingPrice.toFixed(2)}</Typography>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemText primary="Tax" />
                      <Typography>₹{order.taxPrice.toFixed(2)}</Typography>
                    </ListItem>
                    <Divider sx={{ my: 2 }} />
                    <ListItem disablePadding>
                      <ListItemText primary="Total" />
                      <Typography variant="h6">₹{order.totalPrice.toFixed(2)}</Typography>
                    </ListItem>
                  </List>
                  {!order.isPaid && (
                    <Button
                      type="button"
                      variant="contained"
                      fullWidth
                      sx={{ mt: 2 }}
                      onClick={payHandler}
                    >
                      Pay Order
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      ) : (
        <Typography>Order not found</Typography>
      )}
    </Container>
  );
};

export default OrderScreen;
