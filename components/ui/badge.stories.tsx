import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./badge";

const meta: Meta<typeof Badge> = {
  title: "Design System/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "accent", "success", "warning", "danger", "outline"],
    },
  },
  args: { children: "Strong", variant: "success" },
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="success">Strong</Badge>
      <Badge variant="warning">Medium</Badge>
      <Badge variant="danger">Weak</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};
