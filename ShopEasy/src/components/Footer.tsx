import { Grid, Card, CardContent, Typography,Divider  } from "@mui/material";
import electro from "../public/images/electro.png";
import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import IconButton from "@mui/material/IconButton";
export default function footerInPage() {
  return (
    <Card sx={{ minWidth: 275, bgcolor: "#00091d", mt: "15px" }}>
      <CardContent>
        <Grid container spacing={1} sx={{ color: "white" }}>
          <Grid size={{ xs: 6, md: 4 }}>
            <Image src={electro} alt="MyShop" width={80} height={30} />
            <Typography>Votre boutique en ligne préferée</Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 4 }}>
            <Typography>Liens Utiles</Typography>
            <Typography
              sx={{
                textDecoration: "underline",
              }}
            >
              <Link href="/">Accueil</Link>
            </Typography>
            <Typography
              sx={{
                textDecoration: "underline",
              }}
            >
              <Link href="cart">Panier</Link>
            </Typography>
            <Typography
              sx={{
                textDecoration: "underline",
              }}
            >
              <Link href="/">A propos</Link>
            </Typography>
            <Typography
              sx={{
                textDecoration: "underline",
              }}
            >
              <Link href="/">Contact</Link>
            </Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 4 }}>
            <Typography>Suivez-nous</Typography>
            <Typography>
              <IconButton sx={{color :"white"}}>
                <InstagramIcon />
              </IconButton>
              <IconButton sx={{color :"white"}}>
                <FacebookIcon />
              </IconButton>
              <IconButton sx={{color :"white"}}>
                <TwitterIcon />
              </IconButton>
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
      <Divider sx={{borderColor :"white"}} />
    </Card>
  );
}
