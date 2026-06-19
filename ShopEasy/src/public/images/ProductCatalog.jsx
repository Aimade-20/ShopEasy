// ProductCatalog.jsx
// Installation requise dans ton projet :
// npm install @mui/material @mui/icons-material @emotion/react @emotion/styled

import * as React from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
  Typography,
  Button,
} from "@mui/material";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import HeadphonesIcon from "@mui/icons-material/Headphones";

// Remplace "icon" par "image" et utilise <CardMedia component="img" src={...} />
// si tu as de vraies photos produits à afficher.
const products = [
  {
    id: 1,
    name: "iPhone 16",
    category: "Smartphone",
    price: 1200,
    icon: <PhoneIphoneIcon sx={{ fontSize: 90, color: "#1a1a1a" }} />,
  },
  {
    id: 2,
    name: "MacBook Air M2",
    category: "Ordinateur",
    price: 1500,
    icon: <LaptopMacIcon sx={{ fontSize: 90, color: "#1a1a1a" }} />,
  },
  {
    id: 3,
    name: "Sony Headphones",
    category: "Audio",
    price: 200,
    icon: <HeadphonesIcon sx={{ fontSize: 90, color: "#1a1a1a" }} />,
  },
];

function ProductCard({ product }) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #eef0f3",
        boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Zone "image" du produit */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: 200,
          backgroundColor: "#fafafa",
          borderRadius: "12px 12px 0 0",
        }}
      >
        {product.icon}
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {product.category}
        </Typography>
        <Typography
          variant="h6"
          fontWeight={700}
          color="primary"
          sx={{ mt: 1 }}
        >
          {product.price} €
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          fullWidth
          variant="contained"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            py: 1.1,
            fontWeight: 600,
            boxShadow: "none",
          }}
        >
          Voir détails
        </Button>
      </CardActions>
    </Card>
  );
}

export default function ProductCatalog() {
  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
