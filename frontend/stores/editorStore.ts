import { create } from 'zustand';

export interface TextLayer {
  id: string;
  text: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  startSec: number;
  endSec: number;
  style: {
    fontFamily: string;
    fontSize: number;
    color: string;
    isBold: boolean;
    isItalic: boolean;
    isUppercase: boolean;
    textAlign: 'left' | 'center' | 'right';
    animation: 'None' | 'Fade In' | 'Slide Up' | 'Pop' | 'Typewriter';
  };
  isVisible: boolean;
}

export interface AudioTrack {
  id: string;
  src: string;
  startSec: number;
  volume: number;
  fadeIn: number;
  fadeOut: number;
}

export interface Caption {
  id: string;
  word: string;
  startSec: number;
  endSec: number;
}

interface EditorState {
  clipId: string | null;
  videoUrl: string | null;
  sourceYoutubeUrl: string | null;
  duration: number;
  videoDimensions: { width: number; height: number } | null;
  currentTime: number;
  isPlaying: boolean;
  
  textLayers: TextLayer[];
  audioTracks: AudioTrack[];
  captions: Caption[];
  captionStyle: string;
  captionColor: string;
  captionFontSize: number;
  
  selectedTemplate: string | null;
  selectedLayerId: string | null;
  
  history: any[];
  historyIndex: number;

  seekRequestTrigger: number;
  
  // Actions
  setClipId: (id: string) => void;
  setVideoUrl: (url: string) => void;
  setDuration: (duration: number) => void;
  setVideoDimensions: (dimensions: { width: number; height: number }) => void;
  setCurrentTime: (time: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setSelectedLayerId: (id: string | null) => void;
  requestSeek: (time: number) => void;
  resetEditor: () => void;
  
  addTextLayer: (layer: Partial<TextLayer>) => void;
  updateTextLayer: (id: string, partial: Partial<TextLayer>) => void;
  updateTextLayerStyle: (id: string, partialStyle: Partial<TextLayer['style']>) => void;
  deleteTextLayer: (id: string) => void;
  toggleLayerVisibility: (id: string) => void;
  
  setCaptions: (captions: Caption[]) => void;
  setCaptionStyle: (style: string) => void;
  setCaptionColor: (color: string) => void;
  setCaptionFontSize: (size: number) => void;
  deleteCaptionSegment: (id: string) => void;
  updateCaptionSegment: (id: string, word: string) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  clipId: null,
  videoUrl: null,
  sourceYoutubeUrl: null,
  duration: 0,
  videoDimensions: null,
  currentTime: 0,
  isPlaying: false,
  
  textLayers: [],
  audioTracks: [],
  captions: [],
  captionStyle: 'Bold',
  captionColor: '#ffffff',
  captionFontSize: 32,
  
  selectedTemplate: null,
  selectedLayerId: null,
  
  history: [],
  historyIndex: 0,

  seekRequestTrigger: 0,
  
  setClipId: (id) => set({ clipId: id }),
  setVideoUrl: (url) => set({ videoUrl: url }),
  setDuration: (duration) => set({ duration }),
  setVideoDimensions: (dimensions) => set({ videoDimensions: dimensions }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setSelectedLayerId: (id) => set({ selectedLayerId: id }),
  requestSeek: (time) => set(s => ({ currentTime: time, seekRequestTrigger: s.seekRequestTrigger + 1 })),
  resetEditor: () => set({ videoUrl: null, sourceYoutubeUrl: null, videoDimensions: null, textLayers: [], audioTracks: [], captions: [], currentTime: 0, isPlaying: false }),
  
  addTextLayer: (layer) => set(state => {
    const newLayer: TextLayer = {
      id: Math.random().toString(36).substr(2, 9),
      text: layer.text || "New Text",
      x: layer.x || 50,
      y: layer.y || 50,
      startSec: layer.startSec || 0,
      endSec: layer.endSec || state.duration || 5,
      style: layer.style || {
        fontFamily: 'Inter',
        fontSize: 48,
        color: '#FFFFFF',
        isBold: true,
        isItalic: false,
        isUppercase: false,
        textAlign: 'center',
        animation: 'None'
      },
      isVisible: true
    };
    return { textLayers: [...state.textLayers, newLayer], selectedLayerId: newLayer.id };
  }),
  
  updateTextLayer: (id, partial) => set(state => ({
    textLayers: state.textLayers.map(l => l.id === id ? { ...l, ...partial } : l)
  })),
  
  updateTextLayerStyle: (id, partialStyle) => set(state => ({
    textLayers: state.textLayers.map(l => l.id === id ? { ...l, style: { ...l.style, ...partialStyle } } : l)
  })),
  
  deleteTextLayer: (id) => set(state => ({
    textLayers: state.textLayers.filter(l => l.id !== id),
    selectedLayerId: state.selectedLayerId === id ? null : state.selectedLayerId
  })),
  
  toggleLayerVisibility: (id) => set(state => ({
    textLayers: state.textLayers.map(l => l.id === id ? { ...l, isVisible: !l.isVisible } : l)
  })),
  
  setCaptions: (captions) => set({ captions }),
  setCaptionStyle: (style) => set({ captionStyle: style }),
  setCaptionColor: (color) => set({ captionColor: color }),
  setCaptionFontSize: (fontSize) => set({ captionFontSize: fontSize }),
  deleteCaptionSegment: (id) => set(state => ({ captions: state.captions.filter(c => c.id !== id) })),
  updateCaptionSegment: (id, word) => set(state => ({
    captions: state.captions.map(c => c.id === id ? { ...c, word } : c)
  })),
}));
