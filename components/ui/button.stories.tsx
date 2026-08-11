import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Heart, Plus } from "lucide-react";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "Design System/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "accent", "outline", "ghost", "subtle", "link"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon", "iconSm"],
    },
  },
  args: {
    children: "Quick add",
    variant: "default",
    size: "default",
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const Accent: Story = {
  args: { variant: "accent", children: "Save changes" },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Default</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="subtle">Subtle</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="accent">
        <Plus className="h-4 w-4" /> New task
      </Button>
      <Button variant="outline">
        <Heart className="h-4 w-4" /> Save
      </Button>
      <Button variant="ghost" size="icon" aria-label="Like">
        <Heart className="h-4 w-4" />
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, children: "Unavailable" },
};
