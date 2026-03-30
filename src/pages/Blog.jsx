import React from 'react'
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import SendIcon from "@mui/icons-material/Send";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Header from './Header';
function Blog() {
    return (
        <>


            <Box className="hero-sec">
                <Typography variant="h1" align="center">Blog Masonry</Typography>
            </Box>



            <Box className="all-blog">
                <Box className="box-column">
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/blog-post-7-m.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                February 20, 2017 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                GOLDEN DESIGN RULES
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>


                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/Blog-Gallery-2-m-917x1024.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                September 21, 2016 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                PERFECT IMPERFECT
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>

                    <Box className="pink-box">
                        <Typography variant='h6'>
                            The real voyage of discovery
                            consists not in seeking new
                            landscapes, but in new eyes.
                        </Typography>
                        <Typography variant='h4'>
                            - MARCEL PROUST -
                        </Typography>
                    </Box>
                </Box>
                <Box className="box-column">
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2017/02/blog-post-10-m.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                February 19, 2017 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                A CLASSIC APPROACH
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/blog-post-27-m.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                September 21, 2016 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                GOLD AND SILVER
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>

                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/blog-post-26-m.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                September 21, 2016 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                A BUSINESS OF TRUST
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>
                </Box>
            </Box>


            <Box className="all-blog">
                <Box className="box-column">
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/Blog-Gallery-2-1024x718.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                February 20, 2017 / Architecture
                            </Typography>
                            <Typography className="card-title">
                               STEPS TO SUCCESS FOR SMALL BUSINESS
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>

                    <Box className="grey-box">
                        <Typography variant='h5'>
                            ORGANIZING SPACE
                        </Typography>
                        <a href="">https://qodeinteractive.com/wordpress-<br />
                            theme/all4home-home-decoration-theme/</a>
                    </Box>
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/Blog-Gallery-3-1024x718.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                February 19, 2017 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                A CLASSIC APPROACH
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>

                </Box>
                <Box className="box-column">
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/blog-post-14-1.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                September 21, 2016 / Architecture
                            </Typography>
                            <Typography className="card-title">
                                BACK TO THE GREAT OUTDOORS
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>
                    <Box className="blog-card">
                        <Box className="cardimg">
                            <img src="https://all4home.qodeinteractive.com/wp-content/uploads/2016/09/Blog-Gallery-3-m-917x1024.jpg" alt="" />
                        </Box>
                        <CardContent className="card-content">
                            <Typography className="card-meta">
                                February 20, 2017 / Architecture
                            </Typography>
                            <Typography className="card-title">
                               PERFECT IMPERFECT
                            </Typography>
                            <div class="divider"></div>
                            <Typography className="card-desc">
                                Lorem ipsum dolor sit amet, consec
                                tetuer adipiscing elit. Aenean comm odo
                                ligula eget dolor. Aenean cum massa.
                                Cum sociis Theme natoque penatibus et
                                magnis dis...
                            </Typography>
                            <Typography className="card-meta">
                                By Marc Veyne
                            </Typography>
                        </CardContent>
                    </Box>
                </Box>
            </Box>


        </>
    );
}

export default Blog;