import React from 'react'
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from "@mui/material/Typography";
import Grid from '@mui/material/Grid';
import couch from "../assets/couch.png";
import Button from '@mui/material/Button';

export default function Hero() {
  return (
    <>
      <Box component="section"
        sx={{
          bgcolor: 'rgb(59, 93, 80)',
          height: '80vh',
          p: 2,
          border: 0,
          display: 'flex',
          alignItems: 'center',
          flexGrow: 1,
        }} >
        <Container>
          <Grid container spacing={2}>
            <Grid size={5}
              sx={{
                color: "#fff",
                marginTop: "95px"
              }}>
              <Typography variant="h2" component="h1"> Modern Interior Design Studio</Typography>
              <Typography variant="p" sx={{ color: "rgba(255, 255, 255, 0.5);" }}>
                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
              </Typography>
              <br />
              <Button variant="contained"
                sx={{
                  borderRadius: "20px",
                  bgcolor: "rgb(249, 191, 41)",
                  borderColor: "rgb(249, 191, 41)",
                  color: "black",
                  margin: "10px",
                  padding: "8px",
                  width: "150px"
                }}>
                Shop Now
              </Button>
              <Button variant="outlined"
                sx={{
                  borderRadius: "20px",
                  borderColor: "rgba(255, 255, 255, 0.3)",
                  color: "#fff",
                  margin: "10px",
                  padding: "8px",
                  width: "120px"
                }}>
                Explore
              </Button>
            </Grid>
            <Grid size={7}>
              <Box
                component="img"
                src={couch}
                alt="hero"
                sx={{
                  borderRadius: 2
                }}
              />
            </Grid>

          </Grid>
        </Container>
      </Box>
    </>
  )
}
