import type { Meta, StoryObj } from "@storybook/react";
import { ViralityScore } from "../ViralityScore";

const meta: Meta<typeof ViralityScore> = {
  title: "UI/ViralityScore",
  component: ViralityScore,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ViralityScore>;

export const High: Story = {
  args: {
    score: 94,
  },
};

export const Medium: Story = {
  args: {
    score: 55,
  },
};

export const Low: Story = {
  args: {
    score: 22,
  },
};
