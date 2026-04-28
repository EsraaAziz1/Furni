import React from 'react'
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from "@mui/material/Typography";
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";




const itemData = [
    {
        img: product1,
        name: 'Nordic Chair',
        price: "$50.00"

    },
    {
        img: product2,
        name: 'Kruzo Aero Chair',
        price: "$78.00"
    },
    {
        img: product3,
        name: 'Ergonomic Chair',
        price: "$43.00"
    }
]
export default function Product() {
    return (
        <>
            <Box sx={{ bgcolor: " #dee2e6", py: 5 }}>
                <Container maxWidth="lg">
                    <Grid container spacing={2} rowSpacing={3}>
                        <Grid size={3} sx={{ padding: "5px", marginTop: "80px" }}>
                            <Typography fontSize="large" sx={{ fontWeight: "bold" }}>
                                Crafted with excellent material.
                            </Typography>
                            <br />
                            <Typography sx={{ color: "#2f2f2f" }} >
                                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
                            </Typography>
                            <br />
                            <Button variant="outlined"
                                sx={{
                                    borderRadius: "20px",
                                    borderColor: "rgba(255, 255, 255, 0.3)",
                                    color: "#fff",
                                    margin: "10px",
                                    padding: "8px",
                                    width: "120px",
                                    bgcolor: "#2f2f2f"
                                }}>
                                Explore
                            </Button>
                        </Grid>  {/* Text */}

                        <Grid size={9}>
                            <ImageList variant="masonry" cols={3} gap={7}>
                                {itemData.map((item) => (
                                    <ImageListItem key={item.img}>
                                        <Box
                                            component="img"
                                            src={item.img}
                                            alt={item.name}
                                            sx={{
                                                width: "100%",
                                                height: 300,
                                                objectFit: "cover",
                                                borderRadius: 2
                                            }}
                                        />
                                        <ImageListItemBar position="below" title={item.name} sx={{ textAlign: "center" }} />
                                        <ImageListItemBar position="below" title={item.price} sx={{ textAlign: "center" }} />

                                    </ImageListItem>
                                ))}
                            </ImageList>
                        </Grid>
                    </Grid>

                </Container>
            </Box>
        </>
    )
}
