// React Router Dom
import { useSearchParams } from "react-router-dom";

// Material Ui
import { IconButton, InputBase } from "@mui/material";

// Icons
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

/* Imports */

const Searcher = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const updateQuery = (value) => {
        const nextParams = new URLSearchParams(searchParams);

        if (value) {
            nextParams.set("q", value);
        } else {
            nextParams.delete("q");
        }

        nextParams.delete("page");
        setSearchParams(nextParams, { replace: true });
    };

    return (
        <div className="search">
            <div className="search-icon-wrapper">
                <SearchIcon />
            </div>

            <InputBase
                placeholder="Search…"
                inputProps={{ "aria-label": "search products" }}
                className="input-base"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
            />

            {query && (
                <IconButton
                    aria-label="Clear search"
                    size="small"
                    onClick={() => updateQuery("")}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            )}
        </div>
    );
};

export default Searcher;
