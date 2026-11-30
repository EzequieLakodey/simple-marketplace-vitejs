import { useTranslation } from "react-i18next";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

// Components
import CategorySelector from "../../components/CategorySelector/CategorySelector";
import ItemsListContainer from "../../components/ItemsListContainer/ItemsListContainer";

const HERO_IMAGES = [
    "/products/iphone-13-pro.webp",
    "/products/nike-air-jordan-1-red-and-black.webp",
    "/products/heshe-women-s-leather-bag.webp",
    "/products/apple-airpods-max-silver.webp",
];

const Home = () => {
    const { t } = useTranslation();

    return (
        <Box component="main">
            <Box
                sx={{
                    bgcolor: (theme) => theme.palette.heroSurface,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}>
                <Container maxWidth="lg">
                    <Grid
                        container
                        spacing={4}
                        alignItems="center"
                        sx={{ py: { xs: 6, md: 10 } }}>
                        <Grid
                            xs={12}
                            md={7}>
                            <Typography
                                variant="overline"
                                color="secondary.main"
                                sx={{ fontWeight: 600, letterSpacing: 2 }}>
                                {t("home.heroEyebrow")}
                            </Typography>

                            <Typography
                                variant="h1"
                                sx={{
                                    mt: 1,
                                    mb: 2,
                                    fontSize: { xs: "2.4rem", md: "3.5rem" },
                                }}>
                                {t("home.heroTitle")}
                            </Typography>

                            <Typography
                                variant="body1"
                                color="text.secondary"
                                sx={{
                                    mb: 4,
                                    maxWidth: 560,
                                    fontSize: 18,
                                }}>
                                {t("home.heroSubtitle")}
                            </Typography>

                            <Button
                                component="a"
                                href="#catalog"
                                variant="contained"
                                size="large">
                                {t("home.heroCta")}
                            </Button>
                        </Grid>

                        <Grid
                            xs={12}
                            md={5}>
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 2,
                                }}>
                                {HERO_IMAGES.map((src) => (
                                    <Box
                                        key={src}
                                        component="img"
                                        src={src}
                                        alt=""
                                        sx={{
                                            width: "100%",
                                            aspectRatio: "1",
                                            objectFit: "contain",
                                            bgcolor: "background.paper",
                                            borderRadius: 4,
                                            p: 2,
                                            boxShadow: (theme) =>
                                                `0 10px 30px ${theme.palette.shadow}`,
                                        }}
                                    />
                                ))}
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Container
                maxWidth="lg"
                id="catalog"
                sx={{ py: 6, scrollMarginTop: 88 }}>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        gap: 2,
                        mb: 4,
                    }}>
                    <Box>
                        <Typography
                            variant="h2"
                            component="h2">
                            {t("home.shopTitle")}
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 0.5 }}>
                            {t("home.shopSubtitle")}
                        </Typography>
                    </Box>

                    <CategorySelector />
                </Box>

                <ItemsListContainer />
            </Container>
        </Box>
    );
};

export default Home;
