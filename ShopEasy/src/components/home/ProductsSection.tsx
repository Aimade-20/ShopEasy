import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
  Typography,
  Button,
} from "@mui/material";
import Image from "next/image";
import SafetyCheckIcon from '@mui/icons-material/SafetyCheck';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import { Products } from "../../data/products";

export default function ProductsSection() {
  return (
   
    <div>
       <Grid container spacing={3} sx={{marginTop :"15px"}}>
      {Products.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: 200,
              }}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>

            <CardContent>
              <Typography>{product.name}</Typography>
              <Typography>{product.category}</Typography>
              <Typography>{product.price} MAD</Typography>
            </CardContent>

            <CardActions>
              <Button fullWidth>
                Voir détails
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
    <Card sx={{ minWidth: 275 ,bgcolor :"#f6f9fd", mx :"40px",mt:"15px"}}>
      <CardContent>
            <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 4 }} >
             <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} sx={{gap:4}}>
        <Grid size={{ xs: 6, md: 2 }} >
          <SafetyCheckIcon color="primary" sx={{ fontSize: 70 }}/>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }} >
          <Typography>Garantie</Typography>
          <Typography>Produits gerantis</Typography>
          <Typography>jusqu'a 2 ans</Typography>
        </Grid>
      </Grid>
    </Box>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
              <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 2 }}>
          <LocalShippingIcon color="primary" sx={{ fontSize: 70 }}/>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }} >
          <Typography>Livraison Gratuite</Typography>
          <Typography>Livaison gratuite</Typography>
          <Typography>a partir de 50 MAD</Typography>
        </Grid>
      </Grid>
    </Box>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
              <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6, md: 2 }} >
          <HeadsetMicIcon color="primary" sx={{ fontSize: 70 }}/>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }} >
          <Typography>Support 24/7</Typography>
          <Typography>Assistance client</Typography>
          <Typography>disponible</Typography>
        </Grid>
      </Grid>
    </Box>
        </Grid>
      </Grid>
    </Box>
      </CardContent>
    </Card>
    </div>
  );
}