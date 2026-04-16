export interface DashboardData {
  user: {
    name: string;
    plan: string;
  };
  stats: {
    totalClips: { value: number; trend: number }; 
    postsPublished: { value: number; platforms: ('tiktok' | 'instagram' | 'youtube')[] };
    storageUsed: { usedGB: number; totalGB: number };
    avgViralityScore: { value: number; label: string };
  };
  recent_clips: {
    id: string;
    title: string;
    thumbnailUrl: string;
    duration: string;
    viralityScore: number;
    platforms: ('tiktok' | 'instagram' | 'youtube')[];
    createdAt: string;
  }[];
  publish_queue: {
    id: string;
    title: string;
    thumbnailUrl: string;
    platform: 'tiktok' | 'instagram' | 'youtube';
    scheduledAt: string;
    status: 'scheduled' | 'processing' | 'failed' | 'published';
  }[];
  activities: {
    id: string;
    type: 'clip_created' | 'published' | 'system';
    description: string;
    timestamp: string;
  }[];
}
