import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Paper, TextField, Button, Box, CircularProgress, Alert } from '@mui/material';

const Profile = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const { data } = await axios.get('/api/auth/profile', config);
        setName(data.name);
        setEmail(data.email);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    };
    fetchUserProfile();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const { data } = await axios.put('/api/auth/profile', { name, email, password }, config);
      setSuccess('Profile Updated Successfully!');
      localStorage.setItem('userInfo', JSON.stringify(data)); // Update local storage
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ mb: 4 }}>User Profile</Typography>
      <Paper sx={{ p: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        {loading ? <CircularProgress /> : (
          <Box component="form" onSubmit={submitHandler}>
            <TextField fullWidth margin="normal" label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <TextField fullWidth margin="normal" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <TextField fullWidth margin="normal" label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <TextField fullWidth margin="normal" label="Confirm New Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            <Button type="submit" variant="contained" sx={{ mt: 2 }}>Update Profile</Button>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default Profile;
