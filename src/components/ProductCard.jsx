import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(`/product/${product.id}`)}
      sx={{
        height: "100%",
        transition: ".3s",
        boxShadow: 3,

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: 10,
        },
      }}
    >
      <CardMedia component="img" height="250" image={product.image} />

      <CardContent>
        <Typography color="text.secondary">{product.category}</Typography>

        <Typography variant="h6">{product.name}</Typography>

        <Rating value={product.rating} precision={0.5} readOnly />

        <Typography variant="h6" color="primary" my={2}>
          ${product.price}
        </Typography>

        <Button fullWidth variant="contained">
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
