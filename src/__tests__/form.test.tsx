import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useFormField,
} from "../components/form";

afterEach(cleanup);

function EmailForm() {
  const form = useForm<{ email: string }>({ defaultValues: { email: "" } });
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="email"
          rules={{ required: "Email is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <input {...field} />
              </FormControl>
              <FormDescription>Your work address.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit">Save</button>
      </form>
    </Form>
  );
}

describe("Form", () => {
  it("wires label, control and description together", () => {
    render(<EmailForm />);
    const input = screen.getByLabelText("Email");
    const description = screen.getByText("Your work address.");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(input).toHaveAttribute("aria-describedby", description.id);
  });

  it("shows the validation error and marks the control invalid", async () => {
    render(<EmailForm />);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    const message = await screen.findByText("Email is required");
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toContain(message.id);
  });

  it("throws a clear error when a form part is used outside <FormField>", () => {
    function Orphan() {
      const form = useForm();
      return (
        <Form {...form}>
          <FormLabel>Lost</FormLabel>
        </Form>
      );
    }
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Orphan />)).toThrow("useFormField should be used within <FormField>");
    consoleError.mockRestore();
  });

  it("exports the hook", () => {
    expect(typeof useFormField).toBe("function");
  });
});
