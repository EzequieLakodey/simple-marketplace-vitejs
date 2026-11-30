// Components
import Items from "../Items/Items";

// Material Ui
import { Skeleton } from "@mui/material";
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
                        sm={4}
                        xl={3}>
                        <Skeleton
                            variant="rounded"
                            height={360}
                        />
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
