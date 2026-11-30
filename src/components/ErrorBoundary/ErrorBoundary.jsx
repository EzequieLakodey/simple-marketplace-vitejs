import { Component } from "react";

// Material Ui
import { Box, Button, Container, Typography } from "@mui/material";

// PropTypes
import PropTypes from "prop-types";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("ErrorBoundary:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Container>
                    <Box sx={{ py: 10, textAlign: "center" }}>
                        <Typography
                            variant="h3"
                            component="h1"
                            gutterBottom>
                            Something went wrong
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 3 }}>
                            An unexpected error occurred. Please reload the
                            page.
                        </Typography>

                        <Button
                            variant="contained"
                            onClick={() => window.location.reload()}>
                            Reload
                        </Button>
                    </Box>
                </Container>
            );
        }

        return this.props.children;
    }
}

ErrorBoundary.propTypes = {
    children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
