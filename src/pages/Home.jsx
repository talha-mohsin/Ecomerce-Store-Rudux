import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
// import { products } from "../data/products";

import { Box, Container, Grid, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../features/ProductSlice";

const Home = () => {
  const { products } = useSelector((store) => store.products);
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      dispatch(getProducts(data));
    })();
  }, []);

  return (
    <>
      <Container sx={{ py: 6 }}>
        <Typography variant="h4" mb={4} fontWeight="bold" sx={{ mb: 5 }}>
          Featured Products
        </Typography>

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
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>
      </Container>
    </>
  );
};

export default Home;
