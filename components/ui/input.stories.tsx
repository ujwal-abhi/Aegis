import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";
import { Label } from "./label";

const meta: Meta<typeof Input> = {
  title: "Design System/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "maya@aegis.app" },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithLabel: Story = {
  render: () => (
    <div className="w-72 space-y-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" placeholder="maya@aegis.app" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Aegis Pro" },
};
