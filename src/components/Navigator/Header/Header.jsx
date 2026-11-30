// Components
import CartButton from "./CartButton/CartButton";
import DashBoard from "./DashBoard/DashBoard";
import Searcher from "./Searcher/Searcher";

// Material Ui
import { Container, MenuItem, Toolbar } from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

/* Imports */

const Header = () => {
    return (
        <header>
            <Container
                maxWidth={"lg"}
                className="header-container">
                <Grid
                    container
                    className="header-grid-container">
                    <Grid
                        className="header-grid-items"
                        xs={12}
                        sm={1}
                        xl={1}
                        justifyContent="flex-start">
                        <Toolbar
                            disableGutters
                            className="header-toolbar">
                            <MenuItem
                                disableGutters
                                className="header-menu-items">
                                <CartButton />
                            </MenuItem>

                            <MenuItem className="header-menu-items">
                                <DashBoard />
                            </MenuItem>
                        </Toolbar>
                    </Grid>

                    <Grid
                        className="header-grid-items"
                        xs={12}
                        sm={1}
                        xl={1}
                        justifyContent="flex-end">
                        <Toolbar
                            disableGutters
                            className="header-toolbar">
                            <MenuItem
                                disableGutters
                                className="header-menu-items">
                                <Searcher />
                            </MenuItem>
                        </Toolbar>
                    </Grid>
                </Grid>
            </Container>
        </header>
    );
};

export default Header;
