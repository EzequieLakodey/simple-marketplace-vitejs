// React
import { useState } from "react";
import { useTranslation } from "react-i18next";

// Firebase
import { doc, updateDoc } from "firebase/firestore";
import { useQueryClient } from "@tanstack/react-query";

// Material Ui
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Paper,
    Typography,
} from "@mui/material";

// Firebase config
import { db } from "../../utils/firebase/config";

// Hooks
import { useAdminMessages } from "../../utils/hooks/useAdminData";

// Utils
import { formatDateTime } from "../../utils/formatDate";

const statusColor = (status) => {
    if (status === "archived") {
        return "default";
    }

    if (status === "read") {
        return "info";
    }

    return "primary";
};

const AdminMessages = () => {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const { data: messages = [], isLoading } = useAdminMessages();
    const [selectedMessage, setSelectedMessage] = useState(null);

    const updateStatus = async (message, status) => {
        await updateDoc(doc(db, "messages", message.id), { status });

        await queryClient.invalidateQueries({
            queryKey: ["admin-messages"],
        });

        setSelectedMessage(null);
    };

    if (isLoading) {
        return <Typography>{t("common.loading")}</Typography>;
    }

    if (messages.length === 0) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    textAlign: "center",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                }}>
                <Typography color="text.secondary">
                    {t("admin.messages.empty")}
                </Typography>
            </Paper>
        );
    }

    return (
        <>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}>
                {messages.map((message) => {
                    const status = message.status || "new";

                    return (
                        <Paper
                            key={message.id}
                            elevation={0}
                            sx={{
                                p: 2.5,
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 4,
                            }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    gap: 1,
                                }}>
                                <Box>
                                    <Typography
                                        sx={{ fontWeight: 600 }}>
                                        {message.subject}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary">
                                        {t("admin.messages.from")}:{" "}
                                        {message.name} · {message.email}
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary">
                                        {formatDateTime(
                                            message.createdAt,
                                            i18n.language
                                        )}
                                    </Typography>
                                </Box>

                                <Chip
                                    size="small"
                                    color={statusColor(status)}
                                    label={t(`admin.messages.${status}`)}
                                />
                            </Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    mt: 1.5,
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                }}>
                                {message.message}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 1,
                                    mt: 2,
                                }}>
                                <Button
                                    size="small"
                                    onClick={() =>
                                        setSelectedMessage(message)
                                    }>
                                    {t("admin.messages.view")}
                                </Button>

                                {status === "new" && (
                                    <Button
                                        size="small"
                                        onClick={() =>
                                            updateStatus(message, "read")
                                        }>
                                        {t("admin.messages.markRead")}
                                    </Button>
                                )}

                                {status !== "archived" && (
                                    <Button
                                        size="small"
                                        onClick={() =>
                                            updateStatus(message, "archived")
                                        }>
                                        {t("admin.messages.archive")}
                                    </Button>
                                )}
                            </Box>
                        </Paper>
                    );
                })}
            </Box>

            <Dialog
                open={Boolean(selectedMessage)}
                onClose={() => setSelectedMessage(null)}
                fullWidth
                maxWidth="sm">
                <DialogTitle>
                    {selectedMessage?.subject ||
                        t("admin.messages.messageDetails")}
                </DialogTitle>

                {selectedMessage && (
                    <>
                        <DialogContent>
                            <Typography
                                variant="body2"
                                color="text.secondary">
                                {selectedMessage.name} ·{" "}
                                {selectedMessage.email}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                                display="block"
                                sx={{ mb: 2 }}>
                                {formatDateTime(
                                    selectedMessage.createdAt,
                                    i18n.language
                                )}
                            </Typography>

                            <Typography sx={{ whiteSpace: "pre-line" }}>
                                {selectedMessage.message}
                            </Typography>
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setSelectedMessage(null)}>
                                {t("admin.orders.close")}
                            </Button>

                            {!["read", "archived"].includes(
                                selectedMessage.status
                            ) && (
                                <Button
                                    variant="contained"
                                    onClick={() =>
                                        updateStatus(
                                            selectedMessage,
                                            "read"
                                        )
                                    }>
                                    {t("admin.messages.markRead")}
                                </Button>
                            )}
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </>
    );
};

export default AdminMessages;
