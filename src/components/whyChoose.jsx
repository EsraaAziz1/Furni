import React from 'react'
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from "@mui/material/Typography";
import Grid from '@mui/material/Grid';


import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import AutorenewIcon from '@mui/icons-material/Autorenew';

import whychooseusimg from '../assets/whychooseusimg.jpg';

function Feature({ icon, title, text }) {
  return (
    <Box>
      <Box
        sx={{
          width: 50,
          height: 50,
          borderRadius: "50%",
        //   bgcolor: "#e9ecef",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2
        }}
      >
        {icon}
      </Box>

      <Typography fontWeight="bold" mb={1}>
        {title}
      </Typography>

    
      <Typography variant="body2" color="text.secondary">
        {text}
      </Typography>

    </Box>
  );
}

export default function WhyChooseUS() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={1} alignItems="center">

          <Grid size={8}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Why Choose Us
            </Typography>

          
            <Typography color="text.secondary" mb={4}>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit.
              Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Grid container spacing={3}>

          
              <Grid item xs={12} sm={6}>
                <Feature
                  icon={<LocalShippingIcon />}
                  title="Fast & Free Shipping"
                  text="Donec vitae odio quis nisl dapibus malesuada."
                />
              </Grid>

             
              <Grid item xs={12} sm={6}>
                <Feature
                  icon={<ShoppingBagIcon />}
                  title="Easy to Shop"
                  text="Donec vitae odio quis nisl dapibus malesuada."
                />
              </Grid>

             
              <Grid item xs={12} sm={6}>
                <Feature
                  icon={<SupportAgentIcon />}
                  title="24/7 Support"
                  text="Donec vitae odio quis nisl dapibus malesuada."
                />
              </Grid>

           
              <Grid item xs={12} sm={6}>
                <Feature
                  icon={<AutorenewIcon />}
                  title="Hassle Free Returns"
                  text="Donec vitae odio quis nisl dapibus malesuada."
                />
              </Grid>

            </Grid>
          </Grid>

  
          <Grid size={4}>
            <Box
              component="img"
              src={whychooseusimg}
              alt="why choose us"
              sx={{
                width: "100%",
                borderRadius: 4
              }}
            />
          </Grid>

        </Grid>
      </Container>
    </Box>
  )
}
