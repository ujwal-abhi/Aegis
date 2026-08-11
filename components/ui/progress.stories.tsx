import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress } from "./progress";

const meta: Meta<typeof Progress> = {
  title: "Design System/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: { value: 64 },
};
export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  render: (args) => <div className="w-72"><Progress {...args} /></div>,
};

export const Stages: Story = {
  render: () => (
    <div className="w-72 space-y-4">
      <Progress value={20} />
      <Progress value={50} />
      <Progress value={88} />
      <Progress value={100} />
    </div>
  ),
};
