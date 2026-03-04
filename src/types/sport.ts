// src/types/sport.ts

export enum SportType {
  CRICKET = 'cricket',
  FOOTBALL = 'football',
  BASKETBALL = 'basketball',
  TENNIS = 'tennis',
  BASEBALL = 'baseball'
}

export interface SportConfig {
  type: SportType;
  name: string;
  icon: string;
  emoji: string;
  apiEndpoints: ApiEndpoints;
  refreshInterval: number; // seconds
  features: SportFeature[];
}

export interface ApiEndpoints {
  live: string;
  upcoming: string;
  recent: string;
  matchDetail: string;
  series: string;
  schedule: string;
}

export interface SportFeature {
  name: string;
  enabled: boolean;
}

export enum MatchStatus {
  LIVE = 'live',
  UPCOMING = 'upcoming',
  COMPLETED = 'completed',
  DELAYED = 'delayed',
  ABANDONED = 'abandoned',
  NO_RESULT = 'no_result',
  STUMPS = 'stumps',
  TEA = 'tea',
  LUNCH = 'lunch',
  INNINGS_BREAK = 'innings_break',
  DRINKS = 'drinks'
}

export enum MatchFormat {
  // Cricket
  TEST = 'TEST',
  ODI = 'ODI',
  T20 = 'T20',
  T10 = 'T10',
  // Football
  LEAGUE = 'LEAGUE',
  CUP = 'CUP',
  FRIENDLY = 'FRIENDLY',
  // Generic
  REGULAR = 'REGULAR',
  PLAYOFF = 'PLAYOFF',
  FINAL = 'FINAL'
}

export enum FilterType {
  ALL = 'all',
  SERIES = 'series',
  COUNTRY = 'country',
  CLUB = 'club',
  FORMAT = 'format',
  FAVORITE = 'favorite'
}

export interface FilterOption {
  type: FilterType;
  value: string;
  label: string;
}