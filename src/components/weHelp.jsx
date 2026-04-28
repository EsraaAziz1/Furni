import React from 'react'
import { Box, Container, Grid, Typography, Button } from "@mui/material";

import imggrid1 from "../assets/imggrid1.jpg"; 
import imggrid2 from "../assets/imgGrid2.jpg"; 
import imggrid3 from "../assets/imgGrid3.jpg"; 

export default function WeHelp() {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={1} alignItems="center">

          <Grid size={7}>
            <Box sx={{ position: "relative" }}>
              <Box
                component="img"
                src={imggrid1}
                sx={{
                  width: "60%",
                  borderRadius: 4
                }}
              />

            
              <Box
                component="img"
                src={imggrid2}
                sx={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "35%",
                  height:"50%",
                  borderRadius: 4
                }}
              />

              <Box
                component="img"
                src={imggrid3}
                sx={{
                  position: "absolute",
                  bottom: -220,
                  left: "45%",
                  width: "55%",
                  borderRadius: 4,
                  boxShadow: 3
                }}
              />

            </Box>
          </Grid>

      
          <Grid size={5} sx={{marginTop:"20px" , padding:"20px"}}>

            <Typography variant="h4" fontWeight="bold" mb={2}>
              We Help You Make Modern Interior Design
            </Typography>

            <Typography color="text-black" mb={3}>
             Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique. Pellentesque habitant morbi tristique senectus et netus et malesuada
            </Typography>

          <br />
            <Grid container size={12} cols={4} >
              {["Donec vitae odio quis nisl dapibus malesuada", "Donec vitae odio quis nisl dapibus malesuada", "Donec vitae odio quis nisl dapibus malesuada", "Donec vitae odio quis nisl dapibus malesuada"].map((item, i) => (
                <Grid item xs={6} key={i}>
                  <Typography>
                    • {item}
                  </Typography>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              sx={{
                borderRadius: "30px",
                px: 4,
                py: 1.5,
                bgcolor: "#2f2f2f"
              }}
            >
              Explore
            </Button>

          </Grid>

        </Grid>
      </Container>
    </Box>
  )
}