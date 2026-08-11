import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LifeRings } from "./life-rings";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const meta: Meta<typeof LifeRings> = {
  title: "Dashboard/Life Rings",
  component: LifeRings,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Aegis's signature widget — an Apple Watch-style activity ring reimagined to blend health, finance, and focus into one 'life score'.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof LifeRings>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Life score</CardTitle>
        <CardDescription>Health, finance & focus, blended</CardDescription>
      </CardHeader>
      <div className="px-6 pb-6">
        <LifeRings />
      </div>
    </Card>
  ),
};
