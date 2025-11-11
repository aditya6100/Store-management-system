import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, Box, Button, TextField, Paper, List, ListItem, ListItemText, IconButton, CircularProgress, Alert, Grid } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const CategoriesList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get('/api/categories');
      setCategories(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/categories', { name, description }, config);
      setName('');
      setDescription('');
      fetchCategories(); // Refresh list
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/categories/${id}`, config);
        fetchCategories(); // Refresh list
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" sx={{ mb: 4 }}>Manage Categories</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Add New Category</Typography>
            <Box component="form" onSubmit={submitHandler}>
              <TextField
                fullWidth
                margin="normal"
                label="Category Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <TextField
                fullWidth
                margin="normal"
                label="Description (Optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Button type="submit" variant="contained" sx={{ mt: 2 }}>Create</Button>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Existing Categories</Typography>
            {loading ? <CircularProgress /> : (
              <List>
                {categories.map(cat => (
                  <ListItem key={cat._id} divider secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => deleteHandler(cat._id)}>
                      <DeleteIcon />
                    </IconButton>
                  }>
                    <ListItemText primary={cat.name} secondary={cat.description} />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CategoriesList;
