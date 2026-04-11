import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge";

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Success: Story = {
  args: {
    variant: "success",
    children: "READY",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    children: "DRAFT",
  },
};

export const Error: Story = {
  args: {
    variant: "error",
    children: "FAILED",
  },
};

export const Info: Story = {
  args: {
    variant: "info",
    children: "PRO",
  },
};
