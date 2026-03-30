import React from 'react'
import Box from '@mui/material/Box';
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




function Fotter() {
    return (
        <>



            <Box className="footer">
                <Box className="footer-top">

                    <Box className="footer-row">

                        {/* Column 1 */}
                        <Box className="footer-col">
                            <Box className="footer-logo">
                                <Box className="footer-icon">
                                    <HomeIcon />
                                </Box>
                                <Box className="flogo-text">
                                    All4<span>HOME</span>
                                </Box>
                            </Box>

                            <Typography className="footer-text">
                                Pro inimicus sapientem an, ad cibo velit mollis mei,
                                ne vim adhuc gubergren. Vis no intellegat voluptatibus,
                                vim an partem admodum copiosae,
                            </Typography>

                            <div className="contact">
                                <p><LocationOnIcon />620 Eighth Avenue, New York,<br /> New York, 10018.</p>
                                <p><EmailIcon />all4home@example.com</p>
                                <p><PhoneIcon />+(1) 212-556-3622</p>
                            </div>
                        </Box>

                        {/* Column 2 */}
                        <Box className="footer-col center-col">
                            <Typography className="footer-title">Twitter feed</Typography>
                            <Typography className="twitter-text">
                                Couldn't connect with Twitter
                            </Typography>
                        </Box>

                        {/* Column 3 */}
                        <Box className="footer-col">
                            <Typography className="footer-title">Newsletter</Typography>

                            <Typography className="footer-text">
                                Set up your footer quickly using the footer widget areas.
                                With the option of 1-4 footer columns, you can be sure that
                                all relevant information will look gorgeous in your footer.
                            </Typography>

                            <div className="newsletter">
                                <TextField
                                    placeholder="Your E-Mail"
                                    variant="outlined"
                                    size="small"
                                    className="newsletter-input"
                                />
                                <IconButton className="newsletter-btn">
                                    <SendIcon />
                                </IconButton>
                            </div>

                            <div className="social">
                                <span>Follow us:</span>
                                <InstagramIcon />
                                <TwitterIcon />
                                <FacebookIcon />
                                <XIcon />
                            </div>
                        </Box>

                    </Box>

                </Box>

                <div className="footer-bottom">
                    © 2017 Qode Interactive, All Rights Reserved
                </div>
            </Box>



        </>
    );
}

export default Fotter;
