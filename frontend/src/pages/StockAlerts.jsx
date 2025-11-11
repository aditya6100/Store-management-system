import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Grid, Typography, Card, CardContent, Box, CircularProgress, Alert } from '@mui/material';

const StockAlertCard = ({ product }) => {
  let cardStyle = {};
  if (product.countInStock === 0) {
    cardStyle = { borderLeft: '5px solid #ef5350' }; // Red for Critical
  } else if (product.needsReorder) {
    cardStyle = { borderLeft: '5px solid #ff9800' }; // Orange for Low Stock
  }

  return (
    <Grid item xs={12} sm={6} md={4}>
      <Card sx={cardStyle}>
        <CardContent>
          <Typography variant="h6">{product.name}</Typography>
          <Typography color="text.secondary">Current Stock: {product.countInStock}</Typography>
        </CardContent>
      </Card>
    </Grid>
  );
};

const StockAlerts = () => {
  const [alertProducts, setAlertProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlertProducts = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const token = userInfo ? userInfo.token : null;
        if (!token) { setLoading(false); return; }

        const config = { headers: { Authorization: `Bearer ${token}` } };
        const { data } = await axios.get('/api/products/reorder', config);
        setAlertProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchAlertProducts();
  }, []);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4 }}>Stock Alerts</Typography>
      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Grid container spacing={3}>
          {alertProducts.length > 0 ? (
            alertProducts.map(p => <StockAlertCard key={p._id} product={p} />)
          ) : (
            <Typography sx={{ m: 2 }}>No stock alerts right now. Everything looks healthy!</Typography>
          )}
        </Grid>
      )}
    </Container>
  );
};

export default StockAlerts;
