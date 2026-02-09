"use client";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";

import type { AiResponse } from "@/features/ai/api/aiClient";

type AiOutputProps = {
  output: AiResponse | null;
  isLoading?: boolean;
  onClear?: () => void;
  onCopy?: (text: string) => void;
};

export default function AiOutput({
  output,
  isLoading,
  onClear,
  onCopy,
}: AiOutputProps) {
  const [open, setOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState<string | null>(null);

  const assets = output?.assets ?? [];
  const text = output?.text ?? "";

  const status: "draft" | "ready" | "error" = useMemo(() => {
    if (isLoading) return "draft";
    return output ? "ready" : "draft";
  }, [isLoading, output]);

  const statusChip = () => {
    if (status === "ready") return <Chip size="small" label="آماده" />;
    if (status === "error") return <Chip size="small" label="خطا" />;
    return <Chip size="small" label="در حال آماده‌سازی" />;
  };

  const openPreview = (url: string) => {
    setActiveUrl(url);
    setOpen(true);
  };

  const closePreview = () => {
    setOpen(false);
    setActiveUrl(null);
  };

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header ثابت */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pb: 1 }}
      >
        <Stack spacing={0.25}>
          <Typography variant="subtitle1" fontWeight={800}>
            خروجی
          </Typography>
        </Stack>

        {statusChip()}
      </Stack>

      {/* Body اسکرول‌دار */}
      <Box sx={{ flex: 1, overflow: "auto", py: 2 }}>
        {isLoading && (
          <Stack alignItems="center" justifyContent="center" sx={{ py: 6 }}>
            <CircularProgress />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              در حال دریافت خروجی…
            </Typography>
          </Stack>
        )}

        {!isLoading && !output && (
          <Stack sx={{ py: 2 }} spacing={1}>
            <Typography variant="body2" color="text.secondary">
              هیچ خروجی‌ای برای نمایش وجود ندارد
            </Typography>
          </Stack>
        )}

        {!isLoading && output && (
          <Stack spacing={2}>
            {/* Media box ثابت */}
            <Box
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                p: 1.5,
                minHeight: 180,
              }}
            >
              {assets.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  خروجی رسانه‌ای (عکس/ویدیو) ارسال نشده.
                </Typography>
              ) : (
                <Stack spacing={1}>
                  {/* تصاویر */}
                  {assets.some((a) => a.type === "image") && (
                    <Stack direction="row" gap={1} flexWrap="wrap">
                      {assets
                        .filter((a) => a.type === "image")
                        .map((a, idx) => (
                          <Box
                            key={a.id ?? `${a.url}-${idx}`}
                            onClick={() => openPreview(a.url)}
                            sx={{
                              width: 110,
                              height: 110,
                              borderRadius: 2,
                              overflow: "hidden",
                              border: "1px solid",
                              borderColor: "divider",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              bgcolor: "background.paper",
                            }}
                            title="برای نمایش بزرگ کلیک کن"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={a.url}
                              alt={`output-${idx}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </Box>
                        ))}
                    </Stack>
                  )}

                  {/* ویدیو */}
                  {assets.some((a) => a.type === "video") && (
                    <Stack spacing={1}>
                      {assets
                        .filter((a) => a.type === "video")
                        .map((a, idx) => (
                          <Box
                            key={a.id ?? `${a.url}-${idx}`}
                            sx={{
                              borderRadius: 2,
                              overflow: "hidden",
                              border: "1px solid",
                              borderColor: "divider",
                            }}
                          >
                            <video
                              controls
                              style={{ width: "100%", display: "block" }}
                              src={a.url}
                            />
                          </Box>
                        ))}
                    </Stack>
                  )}
                </Stack>
              )}
            </Box>

            {/* Text output */}
            <Box
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                p: 1.5,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              <Typography variant="body2">
                {text?.trim() ? text : "متنی برای نمایش وجود ندارد."}
              </Typography>
            </Box>
          </Stack>
        )}
      </Box>

      <Divider />

      {/* Footer ثابت */}
      <Stack direction="row" spacing={1} sx={{ pt: 2, direction: "ltr" }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<ContentCopyRoundedIcon />}
          onClick={() => onCopy?.(text)}
          disabled={!text?.trim() || isLoading}
        >
          کپی متن
        </Button>

        <IconButton aria-label="clear" onClick={onClear} disabled={isLoading}>
          <DeleteOutlineRoundedIcon />
        </IconButton>
      </Stack>

      {/* Dialog برای نمایش بزرگ عکس */}
      <Dialog open={open} onClose={closePreview} maxWidth="md" fullWidth>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ p: 1 }}
        >
          <Typography variant="subtitle2" sx={{ px: 1 }}>
            پیش‌نمایش
          </Typography>
          <IconButton onClick={closePreview} aria-label="close">
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
        <Divider />
        <Box sx={{ p: 2 }}>
          {activeUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeUrl}
              alt="preview"
              style={{ width: "100%", height: "auto", borderRadius: 12 }}
            />
          )}
        </Box>
      </Dialog>
    </Box>
  );
}
