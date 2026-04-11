import type { Meta, StoryObj } from "@storybook/react";
import { PlatformBadge } from "../PlatformBadge";

const meta: Meta<typeof PlatformBadge> = {
  title: "UI/PlatformBadge",
  component: PlatformBadge,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PlatformBadge>;

export const TikTok: Story = {
  args: {
    platform: "tiktok",
  },
};

export const Instagram: Story = {
  args: {
    platform: "instagram",
  },
};

export const YouTube: Story = {
  args: {
    platform: "youtube",
  },
};
