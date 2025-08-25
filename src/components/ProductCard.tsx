'use client';
import { Card, CardContent, CardMedia, Typography } from '@mui/material';

export default function ProductCard({ product }) {
  return (
    <Card>
      <CardMedia
        component="img"
        height="140"
        image={product.image || '/placeholder.png'}
        alt={product.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.price} ₽
        </Typography>
      </CardContent>
    </Card>
  );
}
