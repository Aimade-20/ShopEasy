import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography"; // Optional: Use MUI's Typography for consistent styling
export default function HeroSection() {
  return (
    <Box
      className="hero-section"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", 
        flexDirection: { xs: "column", md: "row" }, 
        gap: 4, 
        p: { xs: 4, md: 8 }, 
      }}
    >
      <Box sx={{ maxWidth: "500px" }}>
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#000" }}
        >
          Bienvenue chez <span style={{ color: "#1263eb" }}>MyShop</span>
        </Typography>
        <Typography variant="body1" sx={{ mb: 3, color: "#000" }}>
          Découvrez notre sélection de produits exclusifs pour répondre à tous
          vos besoins.
        </Typography>
        <Button variant="contained" size="large">
          Voir nos produits
        </Button>
      </Box>
    </Box>
  );
}
