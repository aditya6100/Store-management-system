import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, Card, CardContent, CardMedia, Select, MenuItem, FormControl, InputLabel, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const CartScreen = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCartItems = localStorage.getItem('cartItems');
    if (storedCartItems) {
      setCartItems(JSON.parse(storedCartItems));
    }
  }, []);

  const addToCartHandler = async (productId, qty) => {
    const { data } = await axios.get(`/api/products/${productId}`);
    const item = {
      product: data._id,
      name: data.name,
      image: data.image,
      price: data.price,
      countInStock: data.countInStock,
      qty,
    };

    const existItem = cartItems.find((x) => x.product === item.product);

    if (existItem) {
      setCartItems(
        cartItems.map((x) => (x.product === existItem.product ? item : x))
      );
    } else {
      setCartItems([...cartItems, item]);
    }
  };

  const removeFromCartHandler = (id) => {
    setCartItems(cartItems.filter((x) => x.product !== id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping'); // Redirect to login if not logged in, then to shipping
  };

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Shopping Cart
      </Typography>
      {cartItems.length === 0 ? (
        <Card sx={{ textAlign: 'center', p: 4 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Your cart is empty. Start shopping now!</Typography>
          <Button component={Link} to="/products" variant="contained">
            Go Shopping
          </Button>
        </Card>
      ) : (
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {cartItems.map((item) => (
              <Card key={item.product} sx={{ display: 'flex', mb: 2 }}>
                <CardMedia
                  component="img"
                  sx={{ width: 151 }}
                  image={item.image}
                  alt={item.name}
                />
                <CardContent sx={{ flex: '1 0 auto' }}>
                  <Typography component={Link} to={`/product/${item.product}`} variant="h5" sx={{ textDecoration: 'none', color: 'inherit' }}>
                    {item.name}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" component="div">
                    ₹{item.price}
                  </Typography>
                </CardContent>
                <FormControl sx={{ m: 1, minWidth: 120 }}>
                  <InputLabel id={`qty-label-${item.product}`}>Qty</InputLabel>
                  <Select
                    labelId={`qty-label-${item.product}`}
                    id={`qty-select-${item.product}`}
                    value={item.qty}
                    label="Qty"
                    onChange={(e) => addToCartHandler(item.product, Number(e.target.value))}
                  >
                    {[...Array(item.countInStock).keys()].map((x) => (
                      <MenuItem key={x + 1} value={x + 1}>
                        {x + 1}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <IconButton aria-label="delete" onClick={() => removeFromCartHandler(item.product)}>
                  <DeleteIcon />
                </IconButton>
              </Card>
            ))}
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div" sx={{ mb: 2 }}>
                  Order Summary
                </Typography>
                <Typography variant="body1" sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <span>Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                  <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                </Typography>
                <Button
                  type="button"
                  variant="contained"
                  fullWidth
                  disabled={cartItems.length === 0}
                  onClick={checkoutHandler}
                >
                  Proceed To Checkout
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default CartScreen;
