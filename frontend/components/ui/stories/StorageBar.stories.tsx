import type { Meta, StoryObj } from "@storybook/react";
import { StorageBar } from "../StorageBar";

const meta: Meta<typeof StorageBar> = {
  title: "UI/StorageBar",
  component: StorageBar,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StorageBar>;

export const Default: Story = {
  args: {
    value: 45,
    used: "225GB",
    total: "500GB",
  },
};

export const HighUsage: Story = {
  args: {
    value: 85,
    used: "425GB",
    total: "500GB",
  },
};
