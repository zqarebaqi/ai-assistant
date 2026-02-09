"use client";

import { Box, Container, Grid, Paper } from "@mui/material";
import { useState } from "react";
import type { AiResponse } from "@/features/ai/api/aiClient";
import AiForm from "@/features/ai/components/AiForm";
import AiOutput from "@/features/ai/components/AiOutput";
import { useGenerateAi } from "@/features/ai/hooks/useGenerateAi";

export default function AiPage() {
  const generate = useGenerateAi();
  const [output, setOutput] = useState<AiResponse | null>(null);

  return (
    // <Box
    //   sx={{
    //     minHeight: "calc(100vh - 64px)",
    //     py: 4,
    //     backgroundImage: `
    //   radial-gradient(900px 520px at 12% 10%, rgba(124, 58, 237, 0.35), transparent 62%),
    //   radial-gradient(760px 460px at 88% 18%, rgba(34, 211, 238, 0.26), transparent 60%),
    //   radial-gradient(700px 460px at 55% 92%, rgba(236, 72, 153, 0.18), transparent 62%),
    //   linear-gradient(180deg, #151a2e 0%, #0f1426 45%, #0b1020 100%)
    // `,
    //     backgroundRepeat: "no-repeat",
    //     backgroundSize: "cover",
    //     backgroundAttachment: "fixed",
    //   }}
    // >
    <Container
      maxWidth="lg"
      sx={{
        py: 4,
        height: "calc(100vh - 64px)",
        minHeight: 0,
      }}
    >
      <Grid sx={{ height: "100%", minHeight: 0 }} container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }} sx={{ display: "flex", minHeight: 0 }}>
          <Paper
            sx={{
              height: "100%",
              p: 4,
              borderRadius: 3,
              flex: 1,
              flexDirection: "column",
            }}
          >
            <AiForm
              onSubmit={async (values) => {
                setOutput(null);
                const res = await generate.mutateAsync(values);
                setOutput(res);
              }}
              isSubmitting={generate.isPending}
              // onSubmit={async (values) => {
              //   const res = await generate.mutateAsync(values);
              //   setOutput(res);
              // }}
              // onPreview={async (values) => {
              //   const res = await generate.mutateAsync(values);
              //   console.log("PREVIEW RESPONSE:", res);
              //   setOutput(res);
              // }}
            />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
          <Paper
            sx={{
              p: 4,
              borderRadius: 3,
              flex: 1,
              display: "flex",
              minHeight: 0,
              flexDirection: "column",
            }}
          >
            <AiOutput
              output={output}
              isLoading={generate.isPending}
              onClear={() => setOutput(null)}
              onCopy={(text) => navigator.clipboard.writeText(text)}
            />
          </Paper>
        </Grid>
      </Grid>
    </Container>
    // </Box>
  );
}
