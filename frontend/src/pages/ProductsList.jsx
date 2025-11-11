import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, CircularProgress, Alert, Box, Paper, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ProductCard from '../components/ProductCard';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`/api/products/${id}`, config);
        setProducts(products.filter((product) => product._id !== id));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4">Products</Typography>
        {userInfo && userInfo.isAdmin && (
          <Button 
            component={Link} 
            to="/products/add" 
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #4F46E5 30%, #6366F1 90%)',
              borderRadius: '999px',
              padding: '10px 25px',
              color: 'white'
            }}
          >
            + Add Product
          </Button>
        )}
      </Box>

      <Paper sx={{ p: 2, mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400, border: '1px solid #ccc', borderRadius: 1 }}>
          <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search products..." />
          <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
            <SearchIcon />
          </IconButton>
        </Box>
        <Typography color="text.secondary">Filters and View Toggle Placeholder</Typography>
      </Paper>

      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid key={product._id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} deleteHandler={deleteHandler} userInfo={userInfo} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ProductsList;