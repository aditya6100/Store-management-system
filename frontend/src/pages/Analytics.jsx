import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Grid, Card, CardContent, Typography, Box, CircularProgress, Alert, List, ListItem, ListItemText } from '@mui/material';

const Analytics = () => {
  const [analytics, setAnalytics] = useState({ topSelling: [], leastSelling: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const token = userInfo ? userInfo.token : null;

        if (!token) {
          setError('Not authorized. Please log in.');
          setLoading(false);
          return;
        }

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axios.get('/api/analytics/sales', config);
        setAnalytics(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch analytics data. You may not have admin privileges.');
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Container><Alert severity="error" sx={{ mt: 4 }}>{error}</Alert></Container>;

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Sales Analytics
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="div" gutterBottom>
                Top Selling Products
              </Typography>
              <List>
                {analytics.topSelling.map(product => (
                  <ListItem key={product._id} divider>
                    <ListItemText primary={product.name} secondary={`${product.sold} units sold`} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="div" gutterBottom>
                Least Selling Products
              </Typography>
              <List>
                {analytics.leastSelling.map(product => (
                  <ListItem key={product._id} divider>
                    <ListItemText primary={product.name} secondary={`${product.sold} units sold`} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Analytics;
