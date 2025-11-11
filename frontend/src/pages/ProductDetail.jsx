import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, CircularProgress, Alert, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message
          ? err.response.data.message
          : err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    const existingCartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const existItemIndex = existingCartItems.findIndex(item => item.product === product._id);

    if (existItemIndex !== -1) {
      // Update quantity if item already exists
      existingCartItems[existItemIndex].qty = qty;
    } else {
      // Add new item to cart
      existingCartItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty,
      });
    }
    localStorage.setItem('cartItems', JSON.stringify(existingCartItems));
    navigate('/cart');
  };

  return (
    <Container sx={{ py: 8 }}>
      <Button component={Link} to="/products" sx={{ mb: 4 }} variant="outlined">Go Back</Button>
      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : product ? (
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" component="h1" gutterBottom>
              {product.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {product.description}
            </Typography>
            <Typography variant="h5" color="primary" sx={{ my: 2 }}>
              ₹{product.price}
            </Typography>
            <Typography variant="body1" sx={{ my: 2 }}>
              Status: {product.countInStock > 0 ? <span style={{ color: 'green' }}>In Stock</span> : <span style={{ color: 'red' }}>Out Of Stock</span>}
            </Typography>
            {product.countInStock > 0 && (
              <FormControl sx={{ my: 2, minWidth: 120 }}>
                <InputLabel id="qty-label">Qty</InputLabel>
                <Select
                  labelId="qty-label"
                  id="qty"
                  value={qty}
                  label="Qty"
                  onChange={(e) => setQty(Number(e.target.value))}
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <MenuItem key={x + 1} value={x + 1}>
                      {x + 1}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
            <Button
              onClick={addToCartHandler}
              variant="contained"
              color="primary"
              size="large"
              disabled={product.countInStock === 0}
              sx={{ mt: 2, width: '100%' }}
            >
              Add To Cart
            </Button>
          </Grid>
        </Grid>
      ) : (
        <Typography>Product not found</Typography>
      )}
    </Container>
  );
};

export default ProductDetail;
