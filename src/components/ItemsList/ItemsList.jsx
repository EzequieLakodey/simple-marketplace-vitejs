// Components
import Items from "../Items/Items";

// Material Ui
import { Box, Skeleton } from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

// PropTypes
import PropTypes from "prop-types";

const SKELETON_ITEMS = Array.from({ length: 8 }, (_, index) => index);

const ItemsList = ({ data = [], isLoading = false }) => {
    if (isLoading) {
        return (
            <Grid
                container
                spacing={3}>
                {SKELETON_ITEMS.map((item) => (
                    <Grid
                        key={item}
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}>
                        <Box
                            sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 4,
                                p: 2,
                            }}>
                            <Skeleton
                                variant="rounded"
                                height={200}
                            />
                            <Skeleton
                                width="40%"
                                sx={{ mt: 2 }}
                            />
                            <Skeleton width="80%" />
                            <Skeleton width="30%" />
                            <Skeleton
                                variant="rounded"
                                height={36}
                                sx={{ mt: 1 }}
                            />
                        </Box>
                    </Grid>
                ))}
            </Grid>
        );
    }

    return (
        <Grid
            container
            spacing={3}>
            {data.map((producto) => (
                <Items
                    key={producto.id}
                    producto={producto}
                />
            ))}
        </Grid>
    );
};

ItemsList.propTypes = {
    data: PropTypes.arrayOf(PropTypes.object),
    isLoading: PropTypes.bool,
};

export default ItemsList;
