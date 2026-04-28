import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Container from '@mui/material/Container';


// icons
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const pages = ['Home', 'Shop', 'About us', 'Services', 'Blog', 'Contact us'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

export default function ResponsiveAppBar() {
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: "rgb(59, 93, 80)", color: "#fff" , margin:0 ,p:0 }}>
            <Container>
          
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    Furni.
                </Typography>

                {/*  Pages */}
                <Box sx={{ display: "flex", gap: 3 }}>
                    {pages.map((page) => (
                        <Typography key={page} sx={{ cursor: "pointer" }}>
                            {page}
                        </Typography>
                    ))}

                </Box>

                {/* Responsive */}
                <Box sx={{ display: { xs: "flex", md: "none" } }}>
                    <IconButton onClick={handleOpenNavMenu}>
                        <MenuIcon />
                    </IconButton>

                    <Menu
                        anchorEl={anchorElNav}
                        open={Boolean(anchorElNav)}
                        onClose={handleCloseNavMenu}
                    >
                        {pages.map((page) => (
                            <MenuItem key={page} onClick={handleCloseNavMenu}>
                                {page}
                            </MenuItem>
                        ))}
                    </Menu>
                </Box>
                {/*  Icons */}
                <Box sx={{ display: "flex", gap: 1 }}>

                    <IconButton>
                        <AccountCircleIcon sx={{color:"#fff"}} />
                    </IconButton>

                    <IconButton>
                        <ShoppingCartIcon sx={{color:"#fff"}}/>
                    </IconButton>
                </Box>

            </Toolbar>
                  
            </Container>
        </AppBar>
    );
}
