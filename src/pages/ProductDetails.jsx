import {
  Container,
  Grid,
  Typography,
  Button,
  Rating,
  Chip,
  Box,
  Paper,
  Skeleton,
  Stack,
} from "@mui/material";

import { useParams } from "react-router-dom";
import { getProduct, resetProduct } from "../features/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

const ProductDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const { product } = useSelector((store) => store.products);

  useEffect(() => {
    (async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      dispatch(getProduct(data));
    })();

    return () => {
      dispatch(resetProduct());
    };
  }, []);

  return (
    <Container sx={{ py: 6 }}>
      {product.title ? (
        <Grid container spacing={5}>
          <Grid item xs={12} md={6}>
            <Paper elevation={3}>
              <img
                src={product.image}
                alt={product.name}
                width="100%"
                style={{
                  height: "500px",
                  objectFit: "cover",
                }}
              />
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Chip label={product.category} color="primary" sx={{ mb: 2 }} />

            <Typography variant="h3" fontWeight="bold" gutterBottom>
              {product.name}
            </Typography>

            <Rating value={product.rating} precision={0.5} readOnly />

            <Typography variant="h4" color="secondary" my={3}>
              ${product.price}
            </Typography>

            <Typography color="text.secondary" paragraph>
              {product.description}
            </Typography>

            <Box mt={4}>
              <Button variant="contained" size="large" sx={{ mr: 2 }}>
                Add To Cart
              </Button>

              <Button variant="outlined" size="large">
                Buy Now
              </Button>
            </Box>
          </Grid>
        </Grid>
      ) : (
        <Stack
          spacing={1}
          justifyContent="center"
          alignItems="center"
          sx={{ width: "100%" }}
        >
          <Skeleton variant="square" width={300} height={300} />
          <Skeleton variant="rectangular" width={150} height={17} />
          <Skeleton variant="rectangular" width={200} height={17} />
          <Skeleton variant="rounded" width={1010} height={17} />
          <Skeleton variant="rounded" width={1010} height={17} />
        </Stack>
      )}
    </Container>
  );
};

export default ProductDetails;
