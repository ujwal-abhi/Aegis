import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

const meta: Meta<typeof Tabs> = {
  title: "Design System/Tabs",
  component: Tabs,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="accounts" className="w-96">
      <TabsList>
        <TabsTrigger value="accounts">Accounts</TabsTrigger>
        <TabsTrigger value="transactions">Transactions</TabsTrigger>
        <TabsTrigger value="budget">Budget</TabsTrigger>
      </TabsList>
      <TabsContent value="accounts" className="text-[13px] text-muted">
        4 accounts linked, totaling $284,910.
      </TabsContent>
      <TabsContent value="transactions" className="text-[13px] text-muted">
        7 transactions this week.
      </TabsContent>
      <TabsContent value="budget" className="text-[13px] text-muted">
        Tracking 5 categories this month.
      </TabsContent>
    </Tabs>
  ),
};
