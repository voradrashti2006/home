import React from "react";
import Box from "@mui/material/Box";
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import SendIcon from "@mui/icons-material/Send";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from '@mui/icons-material/X';
import HomeIcon from '@mui/icons-material/Home';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Header from "./Header";


function Login() {
    return (
        <>
            <Box className="hero-sec">
                <Typography variant="h1">My Account</Typography>
            </Box>


    <Box className="login-container">

      <Typography variant="h4" className="login-title">
        LOGIN
      </Typography>

      <Typography className="label">
        Username or email address *
      </Typography>
      <TextField fullWidth className="input-field" />

      <Typography className="label">
        Password *
      </Typography>
      <TextField type="password" fullWidth className="input-field" />

      <Box className="login-row">

        <Box className="remember">
          <Checkbox />
          <Typography>Remember me</Typography>
        </Box>

        <Button className="btn">
               LOG IN
            </Button>
         

      </Box>

      <Typography className="forgot">
        Lost your password?
      </Typography>

    </Box>



        </>
    );
}

export default Login;