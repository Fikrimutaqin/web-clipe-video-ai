import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../Card";
import { Button } from "../Button";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create Project</CardTitle>
        <CardDescription>Deploy your new AI video project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-400">Main content area with details.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card variant="elevated" className="w-[350px]">
      <CardHeader>
        <CardTitle>Premium Feature</CardTitle>
        <CardDescription>This card has a subtle primary glow.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-400">Best for highlighted items like pricing tiers.</p>
      </CardContent>
    </Card>
  ),
};
