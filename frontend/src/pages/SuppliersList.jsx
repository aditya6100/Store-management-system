import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, Box, Button, TextField, Paper, List, ListItem, ListItemText, IconButton, CircularProgress, Alert, Grid } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const SuppliersList = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', contactPerson: '', phone: '', address: '' });

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };

  const fetchSuppliers = async () => {
    try {
      const { data } = await axios.get('/api/suppliers', config);
      setSuppliers(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleInputChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/suppliers', formState, config);
      setFormState({ name: '', email: '', contactPerson: '', phone: '', address: '' });
      fetchSuppliers();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/suppliers/${id}`, config);
        fetchSuppliers();
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4 }}>Manage Suppliers</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Add New Supplier</Typography>
            <Box component="form" onSubmit={submitHandler}>
              <TextField fullWidth margin="normal" label="Supplier Name" name="name" value={formState.name} onChange={handleInputChange} required />
              <TextField fullWidth margin="normal" label="Email" name="email" type="email" value={formState.email} onChange={handleInputChange} required />
              <TextField fullWidth margin="normal" label="Contact Person" name="contactPerson" value={formState.contactPerson} onChange={handleInputChange} />
              <TextField fullWidth margin="normal" label="Phone" name="phone" value={formState.phone} onChange={handleInputChange} />
              <TextField fullWidth margin="normal" label="Address" name="address" value={formState.address} onChange={handleInputChange} />
              <Button type="submit" variant="contained" sx={{ mt: 2 }}>Create</Button>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Existing Suppliers</Typography>
            {loading ? <CircularProgress /> : (
              <List>
                {suppliers.map(sup => (
                  <ListItem key={sup._id} divider secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => deleteHandler(sup._id)}>
                      <DeleteIcon />
                    </IconButton>
                  }>
                    <ListItemText primary={sup.name} secondary={`Contact: ${sup.contactPerson || 'N/A'} | Email: ${sup.email}`} />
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

export default SuppliersList;
