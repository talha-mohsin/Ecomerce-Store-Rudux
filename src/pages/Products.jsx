import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  MenuItem,
} from "@mui/material";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/ProductSlice";
// import { products } from "../data/products";

const Products = () => {
  const [sortBy, setSortBy] = useState("");

  const { products } = useSelector((store) => store.products);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      dispatch(getProducts(data));
    }

    if (!products.length) {
      fetchProducts();
    }
  }, []);

  const sortedProducts = [...products];

  if (sortBy === "low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <Container sx={{ py: 5 }}>
      <Box
        mb={4}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 5
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          All Products
        </Typography>

        <TextField
          select
          size="small"
          label="Sort by Price"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          sx={{ width: 220 }}
        >
          <MenuItem value="default"></MenuItem>
          <MenuItem value="low">Price Low → High</MenuItem>
          <MenuItem value="high">Price High → Low</MenuItem>
        </TextField>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr", // Mobile (1 card)
            sm: "repeat(2, 1fr)", // Tablet (2 cards)
            md: "repeat(3, 1fr)", // Small Laptop (3 cards)
            lg: "repeat(4, 1fr)", // Desktop (4 cards)
          },
          gap: 3,
        }}
      >
        {/* <Grid container spacing={3}> */}
        {sortedProducts.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
        {/* </Grid> */}
      </Box>
    </Container>
  );
};

export default Products;
