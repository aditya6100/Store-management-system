import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Paper, Typography, TextField, Button, CircularProgress, Alert, Box, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const AddEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [supplier, setSupplier] = useState('');
  const [suppliers, setSuppliers] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await axios.get('/api/categories');
      setCategories(data);
    };
    const fetchSuppliers = async () => {
      const { data } = await axios.get('/api/suppliers', { headers: { Authorization: `Bearer ${userInfo.token}` } });
      setSuppliers(data);
    };
    fetchCategories();
    fetchSuppliers();

    if (id) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const { data } = await axios.get(`/api/products/${id}`);
          setName(data.name);
          setPrice(data.price);
          setDescription(data.description);
          setCountInStock(data.countInStock);
          setCategory(data.category || '');
          setSupplier(data.supplier || '');
          setLoading(false);
        } catch (err) {
          setError(err.response?.data?.message || err.message);
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const productData = { name, price, description, countInStock, category, supplier };

      if (id) {
        await axios.put(`/api/products/${id}`, productData, config);
      } else {
        await axios.post('/api/products', productData, config);
      }
      setLoading(false);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" sx={{ mb: 4 }}>{id ? 'Edit Product' : 'Add Product'}</Typography>
      <Paper sx={{ p: 4 }}>
        {loading ? <CircularProgress /> : error ? <Alert severity="error">{error}</Alert> : (
          <Box component="form" onSubmit={submitHandler}>
            <TextField fullWidth margin="normal" label="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <TextField fullWidth margin="normal" label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <FormControl fullWidth margin="normal">
              <InputLabel>Category</InputLabel>
              <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                <MenuItem value=""><em>None</em></MenuItem>
                {categories.map(cat => (
                  <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
              <InputLabel>Supplier</InputLabel>
              <Select value={supplier} label="Supplier" onChange={(e) => setSupplier(e.target.value)}>
                <MenuItem value=""><em>None</em></MenuItem>
                {suppliers.map(sup => (
                  <MenuItem key={sup._id} value={sup._id}>{sup.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField fullWidth margin="normal" label="Description" multiline rows={4} value={description} onChange={(e) => setDescription(e.target.value)} required />
            <TextField fullWidth margin="normal" label="Count In Stock" type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} required />
            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
              <Button type="submit" variant="contained" color="primary">{id ? 'Update' : 'Create'}</Button>
              <Button variant="outlined" component={Link} to="/products">Cancel</Button>
            </Box>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default AddEditProduct;
