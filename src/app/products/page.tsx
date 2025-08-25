'use client';
import { useQuery, gql } from '@apollo/client';
import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import ProductCard from '@/components/ProductCard';

const GET_PRODUCTS = gql`
  query GetProducts($page: Int, $limit: Int, $search: String) {
    products(page: $page, limit: $limit, search: $search) {
      items {
        id
        name
        price
        image
      }
      total
    }
  }
`;

export default function ProductsPage() {
  const { loading, error, data } = useQuery(GET_PRODUCTS, {
    variables: { page: 1, limit: 20 },
  });

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">Error: {error.message}</Typography>;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Каталог товаров
      </Typography>
      <Grid container spacing={3}>
        {data.products.items.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
