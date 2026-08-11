import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar, AvatarFallback } from "./avatar";

const meta: Meta<typeof Avatar> = {
  title: "Design System/Avatar",
  component: Avatar,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>MW</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar className="h-7 w-7 text-[10px]"><AvatarFallback>MW</AvatarFallback></Avatar>
      <Avatar className="h-9 w-9"><AvatarFallback>MW</AvatarFallback></Avatar>
      <Avatar className="h-16 w-16 text-lg"><AvatarFallback>MW</AvatarFallback></Avatar>
    </div>
  ),
};
