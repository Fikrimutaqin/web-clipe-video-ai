import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "Email",
    placeholder: "m@example.com",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Password",
    type: "password",
    helperText: "Must be at least 8 characters long.",
  },
};

export const WithError: Story = {
  args: {
    label: "Username",
    error: "This username is already taken.",
    defaultValue: "fikrimutaqin",
  },
};

export const Disabled: Story = {
  args: {
    label: "API Key",
    disabled: true,
    defaultValue: "sk_test_51Mz...",
  },
};
