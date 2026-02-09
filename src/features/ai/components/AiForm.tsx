"use client";

import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";

type OutputType = "image" | "video";
type Tone =
  | "formal_medical"
  | "friendly_simple"
  | "educational"
  | "soft_promotional";

export type AiFormValues = {
  topic: string;
  outputType: OutputType;
  tone: Tone;
  count?: number;
};

type AiFormProps = {
  onSubmit?: (values: AiFormValues) => void;
  onPreview?: (values: AiFormValues) => void;
  defaultValues?: Partial<AiFormValues>;
  isSubmitting?: boolean;
};

const toneOptions: { value: Tone; label: string }[] = [
  { value: "formal_medical", label: "رسمی و پزشکی" },
  { value: "friendly_simple", label: "صمیمی و قابل‌فهم" },
  { value: "educational", label: "آموزشی" },
  { value: "soft_promotional", label: "تبلیغاتی ملایم" },
];

export default function AiForm({
  onSubmit,
  defaultValues,
  isSubmitting,
}: AiFormProps) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<AiFormValues>({
    mode: "onChange",
    defaultValues: {
      topic: "",
      outputType: "image",
      tone: "educational",
      count: 3,
      ...defaultValues,
    },
  });

  const outputType = watch("outputType");

  const submitHandler = (values: AiFormValues) => {
    const cleaned: AiFormValues =
      values.outputType === "video" ? { ...values, count: undefined } : values;

    onSubmit?.(cleaned);
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      component="form"
      onSubmit={handleSubmit(submitHandler)}
    >
      <Stack spacing={2} sx={{ flex: 1 }}>
        <Stack spacing={0.5}>
          <Typography variant="subtitle1" fontWeight={800}>
            تنظیمات تولید
          </Typography>
          <Typography variant="body2" color="text.secondary">
            موضوع را وارد کنید و نوع خروجی و لحن را انتخاب کنید.
          </Typography>
        </Stack>

        <Controller
          name="topic"
          control={control}
          rules={{
            required: "موضوع الزامی است.",
            minLength: {
              value: 10,
              message: "موضوع باید حداقل ۱۰ کاراکتر باشد.",
            },
            maxLength: {
              value: 800,
              message: "موضوع خیلی طولانی است (حداکثر ۸۰۰).",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              placeholder="مثلاً : روانشناسی برای کودکان زیر 3 سال "
              multiline
              minRows={4}
              fullWidth
              error={!!errors.topic}
              helperText={errors.topic?.message ?? "حداقل ۱۰ کاراکتر "}
            />
          )}
        />
        <FormControl error={!!errors.outputType}>
          <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>
            نوع خروجی را انتخاب کنید
          </Typography>

          <Controller
            name="outputType"
            control={control}
            rules={{ required: "نوع خروجی را انتخاب کنید" }}
            render={({ field }) => (
              <ToggleButtonGroup
                sx={{
                  width: "100%",
                  direction: "ltr",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
                value={field.value}
                exclusive
                onChange={(_, val) => {
                  if (!val) return;
                  field.onChange(val as OutputType);
                }}
                size="small"
              >
                <ToggleButton sx={{ flex: 1 }} value="image">
                  عکس
                </ToggleButton>
                <ToggleButton sx={{ flex: 1 }} value="video">
                  ویدیو (Reels)
                </ToggleButton>
              </ToggleButtonGroup>
            )}
          />
          <FormHelperText>{errors.outputType?.message}</FormHelperText>
        </FormControl>

        <Stack direction={"row"} gap={1}>
          <Stack spacing={1} sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>
              نوع لحن را انتخاب کنید
            </Typography>
            <Controller
              name="tone"
              control={control}
              rules={{ required: "لحن را انتخاب کنید." }}
              render={({ field }) => (
                <FormControl fullWidth error={!!errors.tone}>
                  <Select {...field} labelId="tone-label" value={field.value}>
                    {toneOptions.map((t) => (
                      <MenuItem key={t.value} value={t.value}>
                        {t.label}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>{errors.tone?.message}</FormHelperText>
                </FormControl>
              )}
            />
          </Stack>
          {outputType === "image" && (
            <Stack spacing={1} sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>
                تعداد عکس را انتخاب کنید
              </Typography>
              <Controller
                name="count"
                control={control}
                rules={{
                  required: "برای عکس، تعداد خروجی را مشخص کنید.",
                  min: { value: 1, message: "حداقل ۱" },
                  max: { value: 6, message: "حداکثر ۶" },
                  validate: (v) => Number.isInteger(v) || "عدد صحیح وارد کنید.",
                }}
                render={({ field }) => (
                  <TextField
                    type="number"
                    value={field.value ?? 3}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    inputProps={{ min: 1, max: 6 }}
                    fullWidth
                    error={!!errors.count}
                    helperText={errors.count?.message ?? "بین ۱ تا ۶"}
                  />
                )}
              />
            </Stack>
          )}
        </Stack>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        justifyContent="flex-start"
        sx={{ direction: "ltr", pt: 2, mt: "auto" }}
      >
        <Button
          variant="contained"
          type="submit"
          sx={{ width: "8vw" }}
          disabled={!isValid || isSubmitting}
        >
          تولید
        </Button>
      </Stack>
    </Box>
  );
}
