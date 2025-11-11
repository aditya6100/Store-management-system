import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardActionArea, CardMedia, CardContent, Typography, Button, Box, CardActions } from '@mui/material';

const ProductCard = ({ product, deleteHandler, userInfo }) => {
  return (
    <Card 
      sx={{
        maxWidth: 345, 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%', 
        transition: 'transform 0.2s', 
        '&:hover': { transform: 'scale(1.05)' }
      }}
    >
      <CardActionArea component={Link} to={`/product/${product._id}`}>
        <CardMedia
          component="img"
          height="200"
          image={product.image || 'https://via.placeholder.com/200'}
          alt={product.name}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h5" component="div">
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.description.substring(0, 100)}...
          </Typography>
          <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
            ₹{product.price}
          </Typography>
        </CardContent>
      </CardActionArea>
      {userInfo && userInfo.isAdmin && (
        <CardActions sx={{ marginTop: 'auto', padding: '16px', justifyContent: 'space-between' }}>
            <Button component={Link} to={`/products/edit/${product._id}`} size="small" variant="outlined" color="primary">
                Edit
            </Button>
            <Button onClick={() => deleteHandler(product._id)} size="small" variant="outlined" color="error">
                Delete
            </Button>
        </CardActions>
      )}
    </Card>
  );
};

export default ProductCard;
