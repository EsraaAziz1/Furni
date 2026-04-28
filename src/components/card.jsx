import React from 'react'
import { Box, Container, Grid ,Typography} from "@mui/material";

import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";

function ProductCard({ image, title, desc }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>

      <Box
        component="img"
        src={image}
        alt={title}
        sx={{
          width: 80,
          height: 80,
          borderRadius: 3,
          bgcolor: "#dfe6e9",
          objectFit: "contain",
          p: 1
        }}
      />
      <Box>
        <Typography fontWeight="bold">{title}</Typography>

        <Typography variant="body2" color="text.secondary" mb={1}>
          {desc}
        </Typography>

        <Typography
          sx={{
            fontSize: 14,
            cursor: "pointer",
            "&:hover": { textDecoration: "underline" }
          }}
        >
          Read More
        </Typography>
      </Box>

    </Box>
  );
}

export default function CardChairs() {

  const data = [
    {
      image: product1,
      title: "Nordic Chair",
      desc: "Donec facilisis quam ut purus rutrum lobortis."
    },
    {
      image: product2,
      title: "Kruzo Aero Chair",
      desc: "Donec facilisis quam ut purus rutrum lobortis."
    },
    {
      image: product3,
      title: "Ergonomic Chair",
      desc: "Donec facilisis quam ut purus rutrum lobortis."
    }
  ];

  return (
    <Box sx={{ py: 25 }}>
      <Container maxWidth="lg">
        <Grid container spacing={1}>

          {data.map((item, i) => (
            <Grid size={4} key={i}>
              <ProductCard
                image={item.image}
                title={item.title}
                desc={item.desc}
              />
            </Grid>
          ))}

        </Grid>
      </Container>
    </Box>
  );
}