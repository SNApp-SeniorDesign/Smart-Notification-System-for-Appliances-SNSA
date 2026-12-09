"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { toast } from "sonner"
import { getToken } from "@/lib/auth"

const API_URL = process.env.NEXT_PUBLIC_API_URL

const formSchema = z.object({
  device_name: z
    .string()
    .trim()
    .min(1, "Device Name is required"),

  serial_number: z
    .string()
    .trim()
    .min(1, "Serial Number is required"),
})

type Device = {
  id: number
  device_name: string
  serial_number: string
  user_id: number
  device_status: string
  is_paired: boolean
}

type AddDeviceFormProps = {
  onSuccess?: (device: Device) => void
}

export function AddDeviceForm({
  onSuccess,
  ...props
}: AddDeviceFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      device_name: "",
      serial_number: "",
    },
  })

  async function onSubmit(
    data: z.infer<typeof formSchema>
  ) {
    const token = getToken()

    if (!token) {
      toast.error("You must be signed in", {
        position: "top-center",
      })

      return
    }

    if (!API_URL) {
      toast.error("API URL is not configured", {
        position: "top-center",
      })

      return
    }

    try {
      const res = await fetch(`${API_URL}/device/`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          device_name: data.device_name,
          serial_number: data.serial_number,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json()

        toast.error(
          `Adding device failed: ${
            errorData?.detail || "Unknown error"
          }`,
          {
            position: "top-center",
          }
        )

        return
      }

      const newDevice: Device = await res.json()

      toast.success("Device Add Successful", {
        position: "top-center",
      })

      form.reset()
      onSuccess?.(newDevice)
    } catch (err) {
      console.error(err)

      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to add device. Please try again",
        {
          position: "top-center",
        }
      )
    }
  }

  return (
    <div
      className={cn("flex flex-col gap-6")}
      {...props}
    >
      <Card>
        <CardHeader />
        <CardContent>
          <form
            id="Add-Device-form"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup>
              <Controller
                name="device_name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="device_name">
                      Device Name
                    </FieldLabel>

                    <Input
                      {...field}
                      id="device_name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Laundry SNSA"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="serial_number"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="serial_number">
                      SNSA device MAC Address (Serial Number)
                    </FieldLabel>

                    <Input
                      {...field}
                      id="serial_number"
                      aria-invalid={fieldState.invalid}
                      placeholder="AA:BB:CC:DD:EE:FF"
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Field>
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                >
                  Add Device
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}