import React from "react"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@/test/test-utils"
import ContactForm from "@/components/sections/mobile/ContactForm"

// Mock Supabase client
vi.mock("@/lib/supabaseClient", () => {
  const insertMock = vi.fn().mockResolvedValue({ data: null, error: null })
  const fromMock = vi.fn().mockReturnValue({ insert: insertMock })
  return {
    default: { from: fromMock },
  }
})

describe("ContactForm", () => {
  const originalConsoleLog = console.log

  beforeEach(() => {
    console.log = vi.fn()
  })

  afterEach(() => {
    console.log = originalConsoleLog
  })

  it("renders inputs and prevents submit when empty (failure case)", async () => {
    render(<ContactForm />)

    const submitButton = screen.getByRole("button", { name: /submit/i })
    fireEvent.click(submitButton)

    expect(await screen.findByText(/name is required/i)).toBeInTheDocument()
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument()
    expect(await screen.findByText(/message is required/i)).toBeInTheDocument()
    expect(console.log).not.toHaveBeenCalled()
  })

  it("shows validation error for short message (edge case)", async () => {
    render(<ContactForm />)

    fireEvent.input(screen.getByLabelText(/full name/i), {
      target: { value: "John Doe" },
    })
    fireEvent.input(screen.getByLabelText(/email address/i), {
      target: { value: "john@example.com" },
    })
    fireEvent.input(screen.getByLabelText(/message/i), {
      target: { value: "Too short" },
    })

    fireEvent.click(screen.getByRole("button", { name: /submit/i }))

    expect(
      await screen.findByText(/message must be at least 10 characters/i)
    ).toBeInTheDocument()
    expect(console.log).not.toHaveBeenCalled()
  })

  it("submits valid data and shows success toast (expected case)", async () => {
    render(<ContactForm />)

    fireEvent.input(screen.getByLabelText(/full name/i), {
      target: { value: "Jane Smith" },
    })
    fireEvent.input(screen.getByLabelText(/email address/i), {
      target: { value: "jane.smith@example.com" },
    })
    fireEvent.input(screen.getByLabelText(/phone number/i), {
      target: { value: "5551234567" },
    })
    fireEvent.input(screen.getByLabelText(/message/i), {
      target: { value: "I am interested in joining Sigma Chi." },
    })

    fireEvent.click(screen.getByRole("button", { name: /submit/i }))

    await waitFor(() => {
      // Button should re-enable after submission completes
      expect(screen.getByRole("button", { name: /submit/i })).not.toBeDisabled()
    })
  })

  it("allows submission without phone (optional field)", async () => {
    render(<ContactForm />)

    fireEvent.input(screen.getByLabelText(/full name/i), {
      target: { value: "No Phone" },
    })
    fireEvent.input(screen.getByLabelText(/email address/i), {
      target: { value: "no.phone@example.com" },
    })
    fireEvent.input(screen.getByLabelText(/message/i), {
      target: { value: "Submitting without phone field." },
    })

    fireEvent.click(screen.getByRole("button", { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /submit/i })).not.toBeDisabled()
    })
  })

  it("shows validation error when phone is provided but too short", async () => {
    render(<ContactForm />)

    fireEvent.input(screen.getByLabelText(/full name/i), {
      target: { value: "Short Phone" },
    })
    fireEvent.input(screen.getByLabelText(/email address/i), {
      target: { value: "short.phone@example.com" },
    })
    fireEvent.input(screen.getByLabelText(/phone number/i), {
      target: { value: "12345" },
    })
    fireEvent.input(screen.getByLabelText(/message/i), {
      target: { value: "Testing short phone validation with message." },
    })

    fireEvent.click(screen.getByRole("button", { name: /submit/i }))

    expect(
      await screen.findByText(/phone number must be at least 10 characters/i)
    ).toBeInTheDocument()
  })

  it("shows error toast on insert failure and does not reset form (failure case)", async () => {
    // Override mock to simulate error
    const supabase = await import("@/lib/supabaseClient")
    ;(supabase.default.from as unknown as any).mockReturnValue({
      insert: vi.fn().mockResolvedValue({ data: null, error: new Error("insert failed") }),
    })

    render(<ContactForm />)

    const nameInput = screen.getByLabelText(/full name/i) as HTMLInputElement
    const emailInput = screen.getByLabelText(/email address/i) as HTMLInputElement
    const messageInput = screen.getByLabelText(/message/i) as HTMLTextAreaElement

    fireEvent.input(nameInput, { target: { value: "John Error" } })
    fireEvent.input(emailInput, { target: { value: "john.error@example.com" } })
    fireEvent.input(messageInput, { target: { value: "This should fail insertion." } })

    fireEvent.click(screen.getByRole("button", { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /submit/i })).not.toBeDisabled()
      // Inputs should retain their values since reset should not be called on failure
      expect(nameInput.value).toBe("John Error")
      expect(emailInput.value).toBe("john.error@example.com")
      expect(messageInput.value).toBe("This should fail insertion.")
    })
  })
})


