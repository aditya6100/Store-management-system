import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, CircularProgress, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from 'axios';
import StorefrontIcon from '@mui/icons-material/Storefront';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';

const StatCard = ({ title, value, icon, color }) => (
  <Card>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ p: 2, borderRadius: '50%', background: color, color: '#fff', mr: 2, display: 'flex' }}>
          {icon}
        </Box>
        <Box>
          <Typography variant="h6" color="text.secondary">{title}</Typography>
          <Typography variant="h4" component="p">{value}</Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const ChartPlaceholder = ({ title }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200, background: '#e0e0e0', borderRadius: 1 }}>
        <Typography color="text.secondary">Chart Placeholder</Typography>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [reorderProducts, setReorderProducts] = useState([]);
  const [stats, setStats] = useState({ products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const token = userInfo ? userInfo.token : null;
        if (!token) { setLoading(false); return; }

        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [reorderRes, productsRes, ordersRes] = await Promise.all([
          axios.get('/api/products/reorder', config),
          axios.get('/api/products', config),
          axios.get('/api/orders', config),
        ]);

        setReorderProducts(reorderRes.data);
        setStats({ products: productsRes.data.length, orders: ordersRes.data.length });
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" sx={{ mb: 4 }}>Dashboard</Typography>
      <Grid container spacing={3}>
        {/* Stat Cards */}
        <Grid xs={12} sm={6} lg={3}><StatCard title="Total Products" value={stats.products} icon={<StorefrontIcon />} color="#5c6bc0" /></Grid>
        <Grid xs={12} sm={6} lg={3}><StatCard title="Low Stock Alerts" value={reorderProducts.length} icon={<WarningAmberIcon />} color="#ff9800" /></Grid>
        <Grid xs={12} sm={6} lg={3}><StatCard title="Orders Pending" value={stats.orders} icon={<PendingActionsIcon />} color="#66bb6a" /></Grid>
        <Grid xs={12} sm={6} lg={3}><StatCard title="Revenue" value="₹0" icon={<MonetizationOnIcon />} color="#ef5350" /></Grid>

        {/* Charts Section */}
        <Grid lg={8} md={12} xs={12}><ChartPlaceholder title="Inventory Movement" /></Grid>
        <Grid lg={4} md={12} xs={12}><ChartPlaceholder title="Stock Status" /></Grid>

        {/* Recent Activity Table */}
        <Grid xs={12}>
          <Paper>
            <CardContent>
              <Typography variant="h6" gutterBottom>Recent Activity</Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Transaction ID</TableCell>
                      <TableCell>Product</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {/* Placeholder Row */}
                    <TableRow>
                      <TableCell>#12345</TableCell>
                      <TableCell>Sample Product</TableCell>
                      <TableCell>27 Sep 2025</TableCell>
                      <TableCell>Delivered</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
