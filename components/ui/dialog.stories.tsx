import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./dialog";
import { Button } from "./button";

const meta: Meta<typeof Dialog> = {
  title: "Design System/Dialog",
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="accent">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add vault item</DialogTitle>
          <DialogDescription>Store a new login securely in your vault.</DialogDescription>
        </DialogHeader>
        <p className="text-[13px] text-muted">Form fields would go here.</p>
      </DialogContent>
    </Dialog>
  ),
};
